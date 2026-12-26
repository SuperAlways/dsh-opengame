import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'picker.dart';
import 'assets.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const MaterialApp(debugShowCheckedModeBanner: false, home: GameShell()));
}

class GameShell extends StatefulWidget {
  const GameShell({super.key});
  @override
  State<GameShell> createState() => _GameShellState();
}

class _GameShellState extends State<GameShell> {
  HttpServer? _server;
  WebViewController? _browser;
  String? _error;
  bool _saving = false;
  final _key = base64Url.encode(List<int>.generate(32, (_) => Random.secure().nextInt(256)));
  // IndexedDB uses the full origin, including the port. Keep it stable across restarts.
  static const _host = '127.0.0.1:45329';
  static const _origin = 'http://$_host';

  @override
  void initState() {
    super.initState();
    _start();
  }

  Future<void> _start() async {
    try {
      final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 45329);
      if (!mounted) {await server.close(force: true); return;}
      _server = server;
      server.listen(_serve);
      final web = WebViewController();
      await web.setJavaScriptMode(JavaScriptMode.unrestricted);
      await web.setNavigationDelegate(NavigationDelegate(onNavigationRequest: (request) {
        if (!request.isMainFrame || request.url.startsWith('$_origin/')) {
          return NavigationDecision.navigate;
        }
        return NavigationDecision.prevent;
      }));
      await attachPicker(web);
      if (!mounted) return;
      setState(() => _browser = web);
      await web.loadRequest(Uri.parse('$_origin/?session=$_key'), headers: {'X-OpenGame': _key});
    } catch (_) {
      if (mounted) setState(() => _error = 'OpenGame 无法启动。请检查系统 WebView 或关闭其他实例后重试。');
    }
  }

  Future<void> _serve(HttpRequest req) async {
    final res = req.response;
    try {
      res.headers.set('Cache-Control','no-store');
      res.headers.set('X-Content-Type-Options','nosniff');
      res.headers.set('Referrer-Policy','no-referrer');
      res.headers.set('X-Frame-Options','DENY');
      if (req.headers.value('host') != _host) {res.statusCode = 403;return;}
      final path = req.uri.path;
      if (path == '/native/save' && req.method == 'POST') {
        if (req.headers.value('origin') != _origin || req.headers.value('X-OpenGame') != _key || _saving) {
          res.statusCode = 403; return;
        }
        if (req.contentLength < 1 || req.contentLength > 270 * 1024 * 1024) {res.statusCode = 413;return;}
        final name = Uri.decodeComponent(req.headers.value('X-Name') ?? '').replaceAll(RegExp(r'[\\/:*?"<>|\x00-\x1f]'),'_');
        if (!name.endsWith('.json') && !name.endsWith('.zip')) {res.statusCode = 400;return;}
        _saving = true;
        try {
          final data = BytesBuilder(copy: false);
          await for (final bytes in req) {data.add(bytes);}
          if (!await saveFile(name, data.takeBytes())) res.statusCode = 409;
        } finally {_saving = false;}
        return;
      }
      if (req.method!='GET') {res.statusCode = 405;return;}
      if (path=='/api/status') {
        res.headers.contentType = ContentType.json;
        res.write('{"enabled":false}');
        return;
      }
      final file = path=='/'?'index.html':path.substring(1);
      final type = bundledAssets[file];
      if (type==null) {res.statusCode = 404;return;}
      res.headers.set('Content-Type',type);
      if (file=='index.html') {
        if (req.uri.queryParameters['session']!=_key && req.headers.value('X-OpenGame')!=_key) {
          res.statusCode=403;return;
        }
        final doc = await rootBundle.loadString('web/$file');
        res.add(utf8.encode(doc.replaceFirst('<head>','<head><meta name="og-native" content="$_key">')));
      } else {
        final data=await rootBundle.load('web/$file');
        res.add(data.buffer.asUint8List(data.offsetInBytes,data.lengthInBytes));
      }
    } catch (_) {res.statusCode=500;}
    finally {await res.close();}
  }

  @override
  void dispose() {
    _server?.close(force:true);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final web = _browser;
    return Scaffold(backgroundColor: Colors.white,body: SafeArea(
      child: _error!=null ? Center(child:Text(_error!)) :
      web==null ? const Center(child:CircularProgressIndicator()) :
      PopScope<Object?>(
        canPop:false,
        onPopInvokedWithResult:(didPop, result) async {
          if(didPop) return;
          final handled=await web.runJavaScriptReturningResult('window.openGameBack?.() ?? false');
          if(handled.toString()!='true' && Platform.isAndroid) await SystemNavigator.pop();
        },
        child:WebViewWidget(controller:web),
      ),
    ));
  }
}
