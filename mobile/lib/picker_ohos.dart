import 'dart:typed_data';
import 'package:file_picker/file_picker.dart';
import 'package:webview_flutter/webview_flutter.dart';

Future<void> attachPicker(WebViewController browser) async {}
Future<bool> saveFile(String name, Uint8List bytes) async =>
    await FilePicker.saveFile(fileName:name,bytes:bytes)!=null;
