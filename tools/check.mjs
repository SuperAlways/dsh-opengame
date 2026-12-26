import {readFile,stat} from 'node:fs/promises'
import {validate,checkBlob,pathOf,LIMIT} from '../web/installer.js'
import {unzipSync} from '../web/vendor/fflate.js'

const [file]=process.argv.slice(2)
if(!file)throw Error('node tools/check.mjs <游戏.zip>')
if((await stat(file)).size>LIMIT)throw Error('ZIP 超过 256 MiB')
const names=new Set()
let size=0
const data=unzipSync(new Uint8Array(await readFile(file)),{filter:f=>{
  if(f.name.endsWith('/'))return false
  pathOf(f.name)
  if(names.has(f.name)||names.size>=4096||(size+=f.originalSize)>LIMIT)throw Error('文件重复或超限')
  names.add(f.name)
  return true
}})
if(!data['opengame.json'])throw Error('ZIP 根目录缺少 opengame.json')
const g=validate(JSON.parse(new TextDecoder().decode(data['opengame.json'])))
names.delete('opengame.json')
for(const f of g.files){
  if(!names.delete(f.path))throw Error('缺少 '+f.path)
  await checkBlob(f,new Blob([data[f.path]]))
}
if(names.size)throw Error('清单外文件 '+[...names].join(', '))
console.log(`${g.title} ${g.version} · ${g.protocolVersion?'OpenGame '+g.protocolVersion:'基础清单'} · ${g.files.length} 个资源通过校验`)
