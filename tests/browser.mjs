import {startServer} from '../server.mjs'
import {createRequire} from 'node:module'
import {once} from 'node:events'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const {chromium}=createRequire(import.meta.url)(process.env.OPENGAME_PLAYWRIGHT||'playwright')
const remote=process.argv[2]
const server=remote?null:startServer(0)
if(server)await once(server,'listening')
const base=remote||`http://127.0.0.1:${server.address().port}/`
const folder=process.env.OPENGAME_EVIDENCE
const browser=await chromium.launch({
  executablePath:process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':undefined),
  args:['--disable-background-networking','--disable-sync','--disable-extensions','--disable-component-update','--disable-gpu','--disable-default-apps'],
  ...(remote&&process.env.OPENGAME_PROXY?{proxy:{server:process.env.OPENGAME_PROXY}}:{})
})
let page
try{
  for(const phone of [false,true]){
    const ctx=await browser.newContext({viewport:phone?{width:390,height:844}:{width:1440,height:940},hasTouch:phone,isMobile:phone,acceptDownloads:true})
    page=await ctx.newPage()
    page.setDefaultTimeout(remote?75000:4800)
    const errors=[],resources=[]
    page.on('pageerror',err=>{errors.push(err.message);console.log('Error',err.message.slice(0,180))})
    page.on('request',r=>{if(r.url().startsWith(base+'qinglan/'))resources.push(r.url().slice(base.length))})
    const snap=async name=>{if(folder)await page.screenshot({path:join(folder,(remote?'pages-':'')+(phone?'phone':'pc')+'-'+name+'.png')})}
    const tap=loc=>phone?loc.tap():loc.click()
    const action=a=>tap(page.locator(`[data-a="${a}"]:visible`).last())
    const frame=()=>page.frameLocator('iframe')
    const step=async text=>{
      const button=frame().getByRole('button',{name:text,exact:true})
      await button.waitFor()
      await button.evaluate(el=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(el.isConnected)))))
      await tap(button)
    }
    const see=text=>frame().getByText(text,{exact:false}).first().waitFor()
    const awake=()=>frame().getByRole('heading',{name:'渡口春深'}).waitFor()
    await page.goto(base,{waitUntil:'domcontentloaded',timeout:40000})
    await page.locator('.hero').waitFor()
    await snap('home')
    await action('play')
    await awake()
    console.log(phone?'touch':'desktop','town ready',resources.join(','))
    await step('上山试剑')
    await see('石虎 · 余血 100')
    await action('world')
    await action('power')
    await see('本场辅助')
    await action('world')
    await action('reset')
    await see('攻击 20')
    await action('world')
    await action('power')
    await see('本场辅助')
    for(let i=0;i<3;i++){await step('出剑');await see(i<2?`第 ${i+1} 剑`:'云开见山')}
    await step('回村')
    await awake()
    await action('world')
    await action('invite')
    await step('下月赴约')
    await step('向她表白')
    await see('沈青禾答应了')
    await action('saves')
    await tap(page.locator('dialog [data-a=restore]').first())
    await awake()
    await action('exit')
    await action('edit')
    await action('branch')
    await action('trial')
    await step('上山试剑')
    await step('收剑取灯')
    await see('赤霄让开')
    await action('exit')
    await action('keep')
    await action('close')
    await snap('library')
    await action('read')
    await page.getByText('一封迟到的信',{exact:false}).first().waitFor()
    await action('close')
    await action('watch')
    await page.locator('dialog img').waitFor()
    await action('close')
    await action('downloads')
    await page.waitForFunction(()=>document.querySelectorAll('main .partial').length===0)
    await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
    await ctx.setOffline(true)
    resources.length=0
    await page.reload()
    await page.locator('.hero').waitFor()
    await action('play')
    await step('探索幽篁洞')
    await see('青玉')
    assert.equal(resources.filter(x=>!x.endsWith('/core.js')).length,0)
    await action('exit')
    await action('detail')
    await action('play')
    await awake()
    await step('上山试剑')
    await see('石虎 · 余血 100')
    assert.equal(await frame().getByText('收剑取灯').count(),0)
    await action('exit')
    await action('new')
    await page.locator('#content').waitFor()
    await action('close')
    await action('play')
    await step('点亮星星')
    await see('已收集 1')
    await action('exit')
    await action('play')
    await see('已收集 1')
    await action('world')
      await page.locator('#value0').fill('55')
      await action('modifier')
      await see('已收集 55')
      await action('exit')
      await tap(page.locator('[data-a=detail]').first())
      const download=page.waitForEvent('download')
      await action('export')
      const zip=await (await download).path()
      await action('close')
      await action('import')
      const {readFile}=await import('node:fs/promises')
      await page.locator('#file').setInputFiles({name:'stars.zip',mimeType:'application/zip',buffer:await readFile(zip)})
      await tap(page.locator('dialog [data-a=play]'))
      await see('已收集 0')
      await action('exit')
      assert.deepEqual(errors,[])
    console.log('PASS',phone?'touch':'desktop','fork, restore, controls, content, offline cave, independent local storage')
    await ctx.close()
  }
}catch(e){
  if(page&&!page.isClosed()){
    console.log((await page.locator('body').innerText()).slice(-520))
    console.log('frame',await page.frames().at(-1).locator('body').innerText({timeout:900}).then(t=>t.slice(-200)).catch(()=>null))
    if(folder)await page.screenshot({path:join(folder,'failure.png')})
  }
  throw e
}finally{await browser.close();server?.close()}
