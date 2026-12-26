import {createRequire} from 'node:module'
import {join} from 'node:path'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {startServer} from '../server.mjs'
import {zipSync} from '../web/vendor/fflate.js'
const strToU8=s=>new TextEncoder().encode(s)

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
  let n=1,fail=false
  const html='<title>Tea</title><button></button><script src="game.js"></script>'
  const js=()=>`const b=document.querySelector('button');let n=Number(localStorage.getItem('n')||0);function paint(){b.textContent='V${n} · '+n}paint();b.onclick=()=>{localStorage.setItem('n',++n);paint()}`
  await p.route(base+'tea/**',r=>{
    const path=new URL(r.request().url()).pathname.split('/').pop()
    if(path==='game.js'&&fail==='soft')return r.fulfill({body:'<!doctype html><title>404</title>',contentType:'text/html'})
    if(path==='game.js'&&!fail)return r.fulfill({body:js()})
    if(path==='index.html')return r.fulfill({body:html,contentType:'text/html'})
    return r.fulfill({status:404})
  })
  await p.goto(base)
  await load('tea/index.html')
  await action('play',dialog)
  await play.getByText('V1 · 0').tap()
  await play.getByText('V1 · 1').waitFor()
  await action('exit')
  const a=(await library()).current
  await action('detail')
  await action('check',dialog)
  await see('未发现变化')
  await action('subscribe',dialog)
  await see('每日检查已开')
  assert.equal(Object.values((await library()).watch)[0].enabled,true)
  await action('close')
  await action('detail')
  fail=true
  await action('check',dialog)
  await see('检查未完成')
  assert.equal((await library()).games.length,1)
  fail='soft'
  await action('check',dialog)
  await see('返回了网页')
  assert.equal((await library()).games.length,1)
  fail=false;n=2
  await action('check',dialog)
  await see('game.js')
  assert.equal((await library()).games.length,1)
  await screenshot('updates')
  await action('compareText',dialog)
  await see('V2')
  await action('acceptUpdate',dialog)
  await see('试读旧档副本')
  assert.equal((await library()).current,a)
  await action('carry',dialog)
  await action('confirmCarry',dialog)
  await play.getByText('V2 · 1').tap()
  await play.getByText('V2 · 2').waitFor()
  await action('exit')
  await see('采用试读进度')
  await action('discardRead',dialog)
  await see('试读旧档副本')
  assert.equal((await library()).current,a)
  await action('carry',dialog)
  await action('confirmCarry',dialog)
  await play.getByText('V2 · 1').tap()
  await play.getByText('V2 · 2').waitFor()
  await action('exit')
  await action('adoptRead',dialog)
  await see('已复制存档')
  await action('play',dialog)
  await play.getByText('V2 · 2').waitFor()
  await action('exit')
  const data=await library()
  assert.equal(data.games.length,2)
  assert.equal(data.sessions[a].storage.n,'1')
  await action('detail')
  await action('versions',dialog)
  await screenshot('versions')
  await dialog.locator(`[data-a="detail"][data-id="${a}"]`).tap()
  await action('play',dialog)
  await play.getByText('V1 · 1').waitFor()
  await action('exit')
  await action('detail')
  await action('check',dialog)
  await see('未发现变化')
  assert.equal((await library()).current,a)
  await action('close')
  await p.route(base+'tea.zip',r=>r.fulfill({body:Buffer.from(zipSync({'index.html':strToU8(html),'game.js':strToU8(js())}))}))
  await load('tea.zip')
  await action('play',dialog)
  await play.getByText('V2 · 0').waitFor()
  await action('exit')
  await p.reload()
  await p.locator(`[data-a=detail][data-id="${a}"]`).first().waitFor()
  assert.deepEqual(errors,[])
  console.log('PASS ordinary HTML dependency change, failed check, unchanged result, save isolation, prior version and ZIP')
}finally{await browser.close();server.close()}
