import {startServer} from './server.mjs'
import {spawn} from 'node:child_process'
import {join} from 'node:path'
import {existsSync} from 'node:fs'

const browser=[process.env['ProgramFiles(x86)'],process.env.ProgramFiles,process.env.LOCALAPPDATA]
  .filter(Boolean).flatMap(dir=>['Microsoft/Edge/Application/msedge.exe','Google/Chrome/Application/chrome.exe'].map(p=>join(dir,p))).find(existsSync)
const server=startServer()
server.once('error',err=>{
  console.error(err.code==='EADDRINUSE'?'端口已占用。请检查已启动的本机服务。':err.message)
  process.exitCode=1
})
server.once('listening',()=>{
  const url='http://127.0.0.1:45321/'
  console.log('OpenGame  '+url+'\n请保留此窗口。结束服务可按 Ctrl+C。')
  if(browser){
    const child=spawn(browser,['--app='+url],{stdio:'ignore',detached:true,windowsHide:true})
    child.on('error',()=>console.log('请用浏览器打开上方地址。'))
    child.unref()
  }
})
