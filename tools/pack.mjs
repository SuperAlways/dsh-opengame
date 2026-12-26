import {readFile,readdir,stat,writeFile} from 'node:fs/promises'
import {resolve,join,relative,basename,sep} from 'node:path'
import {zipSync} from '../web/vendor/fflate.js'
import {indexPackage,identify,LIMIT} from '../web/installer.js'

const [directory,output]=process.argv.slice(2)
if(!directory||!output)throw Error('node tools/pack.mjs <游戏目录> <输出.zip>')
const root=resolve(directory)
if(!relative(root,resolve(output)).startsWith('..'))throw Error('输出文件请放在游戏目录之外')
const blobs=Object.create(null),data=Object.create(null)
let size=0
async function add(folder){
  for(const item of await readdir(folder,{withFileTypes:true})){
    if(item.name.startsWith('.')||item.name==='node_modules'||item.isSymbolicLink())continue
    const path=join(folder,item.name)
    if(item.isDirectory()){await add(path);continue}
    const name=relative(root,path).split(sep).join('/')
    if(!item.isFile()||name==='opengame.json')continue
    if((size+=(await stat(path)).size)>LIMIT)throw Error('作品超过 256 MiB')
    data[name]=new Uint8Array(await readFile(path))
    blobs[name]=new Blob([data[name]])
  }
}
await add(root)
let config={}
try{config=JSON.parse(await readFile(join(root,'opengame.json'),'utf8'))}
catch(e){if(e.code!=='ENOENT')throw e}
const game=await indexPackage(blobs,'local',{id:basename(root),title:basename(root),...config})
for(const f of game.files){
  f.phase=config.files?.find(x=>x.path===f.path)?.phase||'start'
}
const {key:id,title,entry,version,story,rules,cover,files,modifiers}=game
const meta={id,title,entry,version,story,rules,cover,files,modifiers}
await identify(meta,'local')
data['opengame.json']=new TextEncoder().encode(JSON.stringify(meta,null,2)+'\n')
await writeFile(output,zipSync(data,{level:0}),{flag:'wx'})
console.log(`已打包 ${files.length} 个文件。解压至静态站点可供链接导入。`)
