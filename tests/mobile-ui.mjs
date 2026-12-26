import {createRequire} from 'node:module'
import {once} from 'node:events'
import {join} from 'node:path'
import {startServer} from '../server.mjs'

const {chromium}=createRequire(import.meta.url)(process.env.OPENGAME_PLAYWRIGHT||'playwright')
const server=startServer(0)
await once(server,'listening')
const base=`http://127.0.0.1:${server.address().port}/`
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)})
try{
  const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
  p.setDefaultTimeout(7000)
  const action=a=>p.locator(`[data-a="${a}"]:visible`).last().tap()
  const game=p.frameLocator('dialog iframe')
  // Playwright frame locators report coordinates before the parent's CSS scale.
  const press=async label=>{
    const point=await game.getByText(label,{exact:true}).evaluate(element=>{
      const r=element.getBoundingClientRect()
      return [(r.x+r.width/2)/innerWidth,(r.y+r.height/2)/innerHeight]
    })
    const box=await p.locator('#device').boundingBox()
    await p.touchscreen.tap(box.x+box.width*point[0],box.y+box.height*point[1])
  }
  const evidence=process.env.OPENGAME_EVIDENCE
  const snap=async name=>{if(evidence)await p.screenshot({path:join(evidence,name+'.png')})}
  const metrics=p.locator('#metrics')
  const read=async pattern=>metrics.filter({hasText:pattern}).waitFor()
  p.on('pageerror',e=>console.log('page error',e.message))
  await p.goto(base)
  await action('import')
  const sample=`<!doctype html><meta name="viewport" content="width=1200">
    <style>button{height:24px} .overlay{position:absolute;left:0;top:0;width:100%;height:60px}</style>
    <button>施法</button><button onclick="this.textContent='已出剑';localStorage.setItem('try','1')">出剑</button>
    <div class="overlay" onclick="this.remove()"></div>`
  await p.locator('#file').setInputFiles({name:'剑阵.html',mimeType:'text/html',buffer:Buffer.from(sample)})
  await p.locator('dialog [data-a=edit]').tap()
  await action('mobileEdit')
  await action('adapt')
  await action('checkScreen')
  await read(/可见 2 .*小于 40 px 的控件 0 .*中心被挡 2/)
  await game.locator('.overlay').tap()
  await read(/中心被挡 0/)
  await press('出剑')
  await game.getByText('已出剑').waitFor()
  await p.selectOption('#variant','base')
  await read(/小于 40 px 的控件 2/)
  await p.selectOption('#variant','trial')
  await read(/小于 40 px 的控件 0/)
  await p.selectOption('#size','3')
  await read(/568 × 254/)
  await action('backPreview')
  await action('discard')
  await action('play')
  await p.frameLocator('#frame iframe').getByText('出剑').waitFor()
  await action('exit')
  await action('settings')
  await action('example')
  await p.frameLocator('#frame iframe').getByText('上山试剑').waitFor()
  await action('exit')
  await action('home')
  await action('edit')
  await action('mobileEdit')
  await snap('mobile-edit')
  await action('adapt')
  await action('checkScreen')
  await read(/可见 3/)
  await press('上山试剑')
  await game.getByText('出剑',{exact:true}).waitFor()
  await read(/可见 2/)
  await snap('mobile-test')
  await p.setViewportSize({width:1360,height:920})
  await p.selectOption('#size','2')
  await read(/844 × 390/)
  await snap('desktop-test')
  console.log('PASS: overlay, small targets, copy, discard, rotation, touch input and preview')
}finally{await browser.close();server.close()}
