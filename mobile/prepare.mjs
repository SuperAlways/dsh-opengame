import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,existsSync,statSync,readdirSync,mkdirSync} from 'node:fs'
import {join,resolve,dirname,relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import {mime} from '../web/player.js'

const [target,platform]=process.argv.slice(2)
if(!target||!['android','ios','ohos'].includes(platform))throw Error('node mobile/prepare.mjs <new output directory outside this repo> android|ios|ohos')
const repo=fileURLToPath(new URL('../',import.meta.url))
const dir=resolve(target)
if(!relative(repo,dir).startsWith('..')||existsSync(dir))throw Error('Choose a fresh directory outside this repository')
const oh=platform==='ohos'
const flutter=process.env.FLUTTER_BIN||'flutter'
const run=(tool,args,cwd)=>execFileSync(tool,args,{cwd,stdio:'inherit',shell:process.platform==='win32'})
run(flutter,['create','--project-name=opengame','--org=io.github.superalways','--platforms='+platform,'--no-pub',dir],repo)
const write=(file,src)=>{mkdirSync(dirname(join(dir,file)),{recursive:true});writeFileSync(join(dir,file),src)}
const change=(file,pattern,next)=>{
  const src=readFileSync(join(dir,file),'utf8')
  if(!pattern.test(src))throw Error('Unexpected Flutter template in '+file)
  write(file,src.replace(pattern,next))
}
const files={}
const folders=new Set()
for(const name of readdirSync(join(repo,'web'),{recursive:true})){
  const path=name.replaceAll('\\','/')
  const src=join(repo,'web',path)
  if(!statSync(src).isFile()||path==='art/logo.png')continue
  files[path]=mime(path)
  folders.add(dirname('web/'+path)+'/')
  write('web/'+path,readFileSync(src))
}
for(const name of ['LICENSE','web/vendor/fflate.LICENSE'])write(name,readFileSync(join(repo,name)))
write('lib/assets.dart','const bundledAssets = <String,String>'+JSON.stringify(files,null,2)+';\n')
write('lib/main.dart',readFileSync(join(repo,'mobile/lib/main.dart')))
write('lib/picker.dart',readFileSync(join(repo,'mobile/lib/',oh?'picker_ohos.dart':'picker.dart')))
write('pubspec.yaml',`name: opengame
publish_to: none
version: 0.0.6+6
environment:
  sdk: '>=3.8.0 <4.0.0'
dependencies:
  flutter:
    sdk: flutter
  webview_flutter: ^4.13.0
  ${oh?'file_picker: ^13.1.0':'webview_flutter_android: ^4.10.0\n  file_picker: 10.3.10'}
dev_dependencies:
  flutter_lints: ^5.0.0
  flutter_launcher_icons: ^0.14.4
flutter:
  uses-material-design: true
  assets:
    - LICENSE
${[...folders].map(folder=>'    - '+folder).join('\n')}
flutter_launcher_icons:
  android: ${platform==='android'}
  ios: ${platform==='ios'}
  image_path: web/art/icon512.png
  remove_alpha_ios: true
`)
if(platform==='android'){
  const manifest='android/app/src/main/AndroidManifest.xml'
  change(manifest,/<application/,`<uses-permission android:name="android.permission.INTERNET" />\n    <application android:networkSecurityConfig="@xml/network_security_config"`)
  change(manifest,/android:label="[^"]*"/,'android:label="OpenGame"')
  write('android/app/src/main/res/xml/network_security_config.xml',`<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
<base-config cleartextTrafficPermitted="false"/>
<domain-config cleartextTrafficPermitted="true"><domain includeSubdomains="false">127.0.0.1</domain></domain-config>
</network-security-config>`)
  change('android/app/build.gradle.kts',/minSdk\s*=\s*flutter.minSdkVersion/,'minSdk = 26')
}else if(platform==='ios'){
  change('ios/Runner/Info.plist',/<dict>/,`<dict>
<key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict>
<key>NSPhotoLibraryUsageDescription</key><string>Choose a local game asset.</string>`)
  change('ios/Runner/Info.plist',/(<key>CFBundleDisplayName<\/key>\s*<string>)[^<]*/,'$1OpenGame')
  change('ios/Runner.xcodeproj/project.pbxproj',/IPHONEOS_DEPLOYMENT_TARGET = [\d.]+;/g,'IPHONEOS_DEPLOYMENT_TARGET = 15.0;')
}else{
  write('pubspec_overrides.yaml',`dependency_overrides:
  webview_flutter:
    git:
      url: https://atomgit.com/oh-flutter/flutter_packages.git
      path: packages/webview_flutter/webview_flutter
      ref: webview_flutter-v4.13.1-ohos-1.0.2
  file_picker:
    git:
      url: https://atomgit.com/oh-flutter/file_picker.git
      ref: 13.1.0-ohos.2
`)
  const module='ohos/entry/src/main/module.json5'
  if(!readFileSync(join(dir,module),'utf8').includes('ohos.permission.INTERNET')){
    if(/"requestPermissions"\s*:/.test(readFileSync(join(dir,module),'utf8')))change(module,/("requestPermissions"\s*:\s*\[)/,'$1{"name":"ohos.permission.INTERNET"},')
    else change(module,/("module"\s*:\s*\{)/,'$1\n"requestPermissions":[{"name":"ohos.permission.INTERNET"}],')
  }
  write('ohos/AppScope/resources/base/media/app_icon.png',readFileSync(join(repo,'web/art/icon512.png')))
}
run(flutter,['pub','get'],dir)
if(!oh)run('dart',['run','flutter_launcher_icons'],dir)
