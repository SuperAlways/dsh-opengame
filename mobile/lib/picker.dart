import 'dart:typed_data';
import 'package:file_picker/file_picker.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';

Future<void> attachPicker(WebViewController browser) async {
  final android = browser.platform;
  if (android is AndroidWebViewController) {
    await android.setOnShowFileSelector((_) async {
      final selection = await FilePicker.platform.pickFiles();
      final path = selection?.files.single.path;
      return path == null ? <String>[] : [Uri.file(path).toString()];
    });
  }
}

Future<bool> saveFile(String name, Uint8List bytes) async =>
    await FilePicker.platform.saveFile(fileName:name,bytes:bytes)!=null;
