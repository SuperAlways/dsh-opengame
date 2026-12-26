import {readdir,readFile,stat,writeFile} from 'node:fs/promises'
import {indexPackage} from '../web/installer.js'

const root=new URL('../web/qinglan/',import.meta.url)
const blobs={}
for(const name of await readdir(root,{recursive:true})){
  const path=name.replaceAll('\\','/')
  const file=new URL(path,root)
  if(path!=='opengame.json'&&(await stat(file)).isFile())blobs[path]=new Blob([await readFile(file)])
}
const {files}=await indexPackage(blobs,'sample')
for(const f of files){
  if(f.path==='art/fight.png')f.phase='next'
  if(f.path==='maps/cave.json'||f.path==='art/lantern.png')f.phase='later'
}
const meta={id:'qinglan',title:'青岚剑录',entry:'index.html',version:'1.0',cover:'art/harbor.png',rules:'maps/gate.json',story:'story.json',files}
await writeFile(new URL('opengame.json',root),JSON.stringify(meta,null,2)+'\n')
if(process.argv[2]){
  const get=path=>blobs[path].text()
  const assets={}
  for(const [path,data] of Object.entries(blobs)){
    if(/\.(json|png)$/.test(path))assets[path]=`data:${path.endsWith('png')?'image/png':'application/json'};base64,${Buffer.from(await data.arrayBuffer()).toString('base64')}`
  }
  const code=`window.offlineAssets=${JSON.stringify(assets)}\n${(await get('core.js')).split('export {')[0]}\n${(await get('game.js')).replace(/^import .+\n/,'')}`
  const single=(await get('index.html')).replace('src="game.js">',()=>`>${code}`)
  await writeFile(process.argv[2],single)
}
