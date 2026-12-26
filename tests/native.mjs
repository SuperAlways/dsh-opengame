import {createRequire} from 'node:module'
import {join} from 'node:path'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {startServer} from '../server.mjs'
import {manifest} from '../web/protocol.js'
import {template} from '../web/studio.js'
import {indexPackage} from '../web/installer.js'

const {chromium}=createRequire(import.meta.url)(process.env.OPENGAME_PLAYWRIGHT||'playwright')
const server=startServer(0)
await once(server,'listening')
const base=`http://127.0.0.1:${server.address().port}/`
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)})
try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:375,height:812}})
  p.setDefaultTimeout(4500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const action=(name,scope=p)=>scope.locator(`[data-a="${name}"]:visible`).last().tap()
  const dialog=p.locator('dialog')
  const see=async text=>{
    try{await dialog.getByText(text,{exact:false}).first().waitFor()}
    catch(e){console.error(await dialog.innerText(),errors);throw e}
  }
  const screenshot=async n=>{if(process.env.OG_PROOF)await p.screenshot({path:join(process.env.OG_PROOF,n+'.png')})}
  const play=p.frameLocator('#frame iframe')
  const library=()=>p.evaluate(async()=> (await import('./library.js')).library)
  const load=async url=>{
    await action('import')
    await p.fill('#url',base+url)
    await action('url')
    await p.tap('#add')
  }
  await p.goto(base)
  await action('new')
  await p.selectOption('#kind','inn')
  await screenshot('create')
  await action('create')
  await p.waitForFunction(()=>document.querySelector('#content')?.value.includes('开门迎客'))
  await action('close')
  await action('play')
  await play.getByText('开门迎客').tap()
  await play.getByText('账房结余 1',{exact:false}).waitFor()
  await action('world')
  await see('安排下一位客人包场')
  await screenshot('director')
  await action('event',dialog)
  await play.getByText('贵客已订下明天的酒席').waitFor()
  await play.getByText('开门迎客').tap()
  await play.getByText('账房结余 6',{exact:false}).waitFor()
  await action('exit')
  const original=(await library()).current
  await action('edit')
  await action('publish',dialog)
  await p.fill('#nextVersion','1.1.0')
  await p.fill('#notes','加入新旅客')
  await p.selectOption('#rule','direct')
  await p.tap('#issue')
  await see('加入新旅客')
  await action('versions',dialog)
  await action('compare',dialog)
  await see('兼容性未知')
  await action('versions',dialog)
  await dialog.locator(`[data-id="${original}"][data-a="detail"]`).tap()
  await action('versions',dialog)
  await action('compare',dialog)
  await see('复制旧档继续')
  await action('carry',dialog)
  await action('confirmCarry',dialog)
  await action('play',dialog)
  await play.getByText('账房结余 6',{exact:false}).waitFor()
  await action('exit')
  await action('edit')
  await action('code')
  await p.waitForFunction(()=>document.querySelector('#content')?.value.includes('const reward=1'))
  await p.fill('#content',(await p.inputValue('#content')).replace('const reward=1','const reward=5'))
  await action('copy')
  await see('手动编辑，请在试玩中核对效果')
  const draft=(await library()).draft.pkg
  assert.equal(draft.protocolVersion,'0.1')
  assert.equal(draft.creation.guide,'creation.md')
  assert.notEqual(draft.release.id,(await library()).games[0].release.id)
  await action('trial')
  await play.getByText('开门迎客').tap()
  await play.getByText('账房结余 11',{exact:false}).waitFor()
  await action('exit')
  await action('discard')
  await dialog.waitFor({state:'hidden'})
  assert.equal((await library()).sessions[original].state.score,6)
  const {files,info}=template({kind:'stars',title:'流星之旅',reward:4})
  let config=manifest(await indexPackage(files,'demo',info))
  await p.route(base+'native/**',async r=>{
    const path=new URL(r.request().url()).pathname.slice(8)
    if(path==='opengame.json')return r.fulfill({json:config})
    if(!files[path])return r.fulfill({status:404})
    return r.fulfill({body:Buffer.from(await files[path].arrayBuffer())})
  })
  await load('native/index.html')
  await action('play',dialog)
  await play.getByText('点亮星星').tap()
  await play.getByText('已收集 4',{exact:false}).waitFor()
  await action('exit')
  const first=(await library()).current
  await p.locator(`[data-a=detail][data-id="${first}"]`).first().tap()
  await action('subscribe',dialog)
  await action('close')
  files['world.md']=new Blob(['观星者收集星尘，点亮新的星图。'])
  config={...manifest(await indexPackage(files,'demo',info)),version:'2.0.0',release:{id:'r2',previous:'r1',notes:'新星图上线，增加星尘记录。'},
    save:{mode:'managed',schemaVersion:2,compatibility:[{action:'migrate',fromSchema:1,fromRelease:'r1',defaults:{dust:7},required:['score','dust']}]}}
  await p.evaluate(async()=>{
    const {library,save}=await import('./library.js')
    Object.values(library.watch)[0].last=1
    await save()
  })
  await p.reload()
  await p.waitForFunction(async()=>Object.values((await import('./library.js')).library.watch)[0].found)
  assert.equal((await library()).games.length,3)
  await p.locator(`[data-a=detail][data-id="${first}"]`).first().tap()
  await action('check',dialog)
  await see('需要转换旧档')
  await screenshot('native-update')
  await action('acceptUpdate',dialog)
  await action('carry',dialog)
  await action('confirmCarry',dialog)
  await see('已复制存档')
  const data=await library()
  assert.equal(data.sessions[first].state.dust,undefined)
  assert.equal(data.sessions[data.games[0].id].state.dust,7)
  assert.equal(data.sessions[data.games[0].id].state.score,4)
  assert.equal(data.current,first)
  assert.deepEqual(errors,[])
  console.log('PASS native creation, director, local release, copy, remix, daily check, migration and prior save')
}finally{await browser.close();server.close()}
