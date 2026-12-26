import {createRequire} from 'node:module'
import {once} from 'node:events'
import {startServer} from '../server.mjs'
import assert from 'node:assert/strict'

const {chromium}=createRequire(import.meta.url)(process.env.OPENGAME_PLAYWRIGHT||'playwright')
const server=startServer(0)
await once(server,'listening')
const base=`http://127.0.0.1:${server.address().port}/`
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined)})
try{
  for(const dpr of [1,1.5,2,3]){
    const p=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:390,height:844},deviceScaleFactor:dpr})
    p.setDefaultTimeout(4500)
    await p.goto(base)
    await p.locator('main [data-a=import]').first().tap()
    const html=`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
      <button style="position:fixed;right:8px;bottom:8px;width:64px;height:64px" onclick="this.textContent=Number(this.textContent)+1">0</button>`
    await p.locator('#file').setInputFiles({name:'corner.html',mimeType:'text/html',buffer:Buffer.from(html)})
    await p.locator('dialog [data-a=play]').tap()
    const b=p.frameLocator('iframe').getByRole('button',{name:'0'})
    await b.waitFor()
    for(const [index,[width,height]] of [[390,844],[844,390],[320,568]].entries()){
      await p.setViewportSize({width,height})
      const box=await p.locator('#frame').boundingBox()
      const frame=p.frames().at(-1)
      await frame.waitForFunction(({width,height})=>Math.abs(innerWidth-width)<2&&Math.abs(innerHeight-height)<2,box,{timeout:2800})
      await frame.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
      assert.equal(await frame.evaluate(()=>document.elementFromPoint(innerWidth-40,innerHeight-40)?.tagName),'BUTTON')
      await p.touchscreen.tap(width-40,height-40)
      await p.frameLocator('iframe').getByRole('button',{name:String(index+1)}).waitFor()
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    }
    console.log('PASS right edge, rotation, small screen, DPR',dpr)
    await p.close()
  }
}finally{await browser.close();server.close()}
