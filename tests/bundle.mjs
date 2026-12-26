// Usage: node tests/bundle.mjs <local build.zip|.apk|.ipa|.hap> [...]
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {basename,extname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {unzipSync} from '../web/vendor/fflate.js'

const root=fileURLToPath(new URL('../web/',import.meta.url))
const player=readdirSync(root,{recursive:true}).map(name=>name.replaceAll('\\','/'))
  .filter(name=>name!=='art/logo.png'&&statSync(join(root,name)).isFile())
const required={
  '.zip':['OpenGame.exe','WebView2Loader.dll','Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll'],
  '.apk':['AndroidManifest.xml','lib/arm64-v8a/libflutter.so'],
  '.ipa':['Payload/Runner.app/Info.plist','Payload/Runner.app/Runner'],
  '.hap':['module.json','ets/modules.abc','resources/rawfile/web/start.html']
}
const sha=data=>createHash('sha256').update(data).digest('hex')
const builds=process.argv.slice(2)
assert.ok(builds.length,'Pass at least one build path')
for(const path of builds){
  const components=required[extname(path)]
  assert.ok(components,'Unknown package type')
  const bytes=readFileSync(path)
  const names=new Set()
  const files=unzipSync(new Uint8Array(bytes),{filter:entry=>{
    if(entry.originalSize>0)names.add(entry.name)
    return /(^|\/)web\//.test(entry.name)
  }})
  for(const name of components)assert.ok(names.has(name),'Missing component '+name)
  const endings=Object.keys(files).filter(key=>key.endsWith('web/qinglan/opengame.json'))
  assert.equal(endings.length,1,'Expected one bundled demo')
  const prefix=endings[0].slice(0,-'qinglan/opengame.json'.length)
  for(const name of player){
    const data=files[prefix+name]
    assert.ok(data&&readFileSync(join(root,name)).equals(data),'Missing or changed '+name)
  }
  const manifest=JSON.parse(new TextDecoder().decode(files[endings[0]]))
  for(const {path:name,size,sha256} of manifest.files){
    const file=files[prefix+'qinglan/'+name]
    assert.equal(file?.length,size,name)
    assert.equal(sha(file),sha256,name)
  }
  console.log(basename(path),player.length,'player files,',manifest.files.length,'verified game assets, sha256',sha(bytes))
}
