import {mkdir,writeFile} from 'node:fs/promises'
import {resolve,join,dirname} from 'node:path'
import {template} from '../web/studio.js'
import {indexPackage} from '../web/installer.js'
import {manifest} from '../web/protocol.js'

const [output,kind='inn',title=kind==='inn'?'小小客栈':'星光收集者']=process.argv.slice(2)
if(!output)throw Error('node tools/create.mjs <新目录> [inn|stars] [游戏名]')
const {files,info}=template({kind,title,reward:1})
const game=await indexPackage(files,'local',info)
const root=resolve(output)
await mkdir(root)
for(const [name,blob] of Object.entries(files)){
  const path=join(root,name)
  await mkdir(dirname(path),{recursive:true})
  await writeFile(path,new Uint8Array(await blob.arrayBuffer()),{flag:'wx'})
}
await writeFile(join(root,'opengame.json'),JSON.stringify(manifest(game),null,2)+'\n',{flag:'wx'})
console.log('已创建原生工程 · '+root)
