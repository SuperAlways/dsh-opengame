import {createRequire} from 'node:module'
import {once} from 'node:events'
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {startServer} from '../server.mjs'
import {digest} from '../web/installer.js'

const {chromium}=createRequire(import.meta.url)(process.env.OPENGAME_PLAYWRIGHT||'playwright')
const server=startServer(0)
await once(server,'listening')
const base=`http://127.0.0.1:${server.address().port}/`
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)})
try{
  const ctx=await browser.newContext({serviceWorkers:'block',isMobile:true,hasTouch:true,viewport:{width:375,height:812}})
  const p=await ctx.newPage()
  p.setDefaultTimeout(7000)
  const requests=[]
  let changed=false,corrupt=false,stalled=true,release
  const gate=new Promise(ok=>release=ok)
  let enter
  const fight=new Promise(ok=>enter=ok)
  const v2=JSON.parse(await readFile(new URL('../web/qinglan/opengame.json',import.meta.url)))
  const payload='{"title":"山门试剑 · 新","routes":[]}'
  Object.assign(v2.files.find(f=>f.path==='maps/gate.json'),{sha256:await digest(payload),size:Buffer.byteLength(payload)})
  v2.version='1.1'
  await p.route(base+'example/**',async route=>{
    const file=route.request().url().slice((base+'example/').length)
    requests.push(file)
    if(file==='art/fight.png')await fight
    if(file==='maps/cave.json'&&stalled)await gate
    if(changed&&file==='opengame.json')return route.fulfill({json:v2})
    if(changed&&file==='maps/gate.json')return route.fulfill({body:corrupt?'bad':payload})
    return route.fulfill({response:await route.fetch({url:base+'qinglan/'+file})})
  })
  const action=name=>p.locator(`[data-a="${name}"]:visible`).last().tap()
  const frame=p.frameLocator('iframe')
  const load=async()=>{
    await action('import')
    await p.fill('#url',base+'example/index.html')
    await action('url')
    if(changed)await action('acceptUpdate')
    else await p.tap('#add')
  }
  await p.goto(base)
  await load()
  await p.locator('dialog [data-a=play]').tap()
  await frame.getByText('练剑 +5').tap()
  await frame.getByText('修行有成',{exact:false}).waitFor()
  await frame.getByText('上山试剑').tap()
  await frame.getByText('正在读取场景…').waitFor()
  assert.ok(await p.locator('#bar [data-a=world]').isDisabled())
  enter()
  await frame.getByText('出剑',{exact:true}).waitFor()
  await p.locator('#bar [data-a=world]:enabled').waitFor()
  await frame.getByText('回村',{exact:true}).tap()
  await frame.getByText('练剑 +5').waitFor()
  assert.equal(requests.includes('maps/cave.json'),true)
  await action('exit')
  await action('downloads')
  await action('pause')
  await p.locator('[data-a=resume]').waitFor()
  await p.reload()
  await action('downloads')
  console.log('after restart',await p.locator('main').innerText())
  await p.locator('[data-a=resume]').waitFor()
  const heroCount=requests.filter(x=>x==='art/harbor.png').length
  release()
  stalled=false
  await action('resume')
  await p.locator('main .badge:not(.partial)').waitFor()
  assert.equal(heroCount,1)
  assert.equal(requests.filter(x=>x==='art/harbor.png').length,1)
  console.log('PASS slow cave, player interaction, pause across reload, resume, cache hit')
  changed=true
  corrupt=true
  await load()
  await p.getByText('校验失败',{exact:false}).first().waitFor()
  await action('close')
  await action('library')
  await action('detail')
  await p.locator('dialog [data-a=play]').tap()
  await frame.getByText('攻击 25',{exact:false}).first().waitFor()
  await action('exit')
  corrupt=false
  await load()
  await p.locator('dialog [data-a=detail]').tap()
  await p.locator('dialog [data-a=play]').tap()
  await frame.getByText('上山试剑').tap()
  await frame.getByText('山门试剑 · 新').waitFor()
  assert.equal(requests.filter(x=>x==='art/harbor.png').length,1)
  await p.setViewportSize({width:812,height:375})
  await frame.getByText('出剑',{exact:true}).tap()
  await frame.getByText('第 1 剑',{exact:false}).waitFor()
  await p.keyboard.press('Escape')
  await p.locator('#screen').waitFor({state:'hidden'})
  console.log('PASS corrupt update rejected, prior save playable, one-file revision, landscape and Escape')
  if(process.argv[2]){
    await p.goto(pathToFileURL(resolve(process.argv[2])).href)
    await p.getByText('上山试剑').tap()
    await p.getByText('出剑',{exact:true}).tap()
    await p.getByText('第 1 剑',{exact:false}).waitFor()
    console.log('PASS standalone file')
  }
}finally{await browser.close();server.close()}
