import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {mime} from './web/player.js'

const root=new URL('./web/',import.meta.url)
const enabled=!!process.env.OPENGAME_DSH_SRC&&process.env.OPENGAME_DSH_ENABLED==='1'
let running=false
function startServer(port=45321){
  const server=createServer(async(req,res)=>{
    const respond=(status,body,type='application/json')=>{
      res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'})
      res.end(Buffer.isBuffer(body)?body:JSON.stringify(body))
    }
    try{
      const host=`127.0.0.1:${server.address().port}`
      if(req.headers.host!==host)return respond(403,{error:'仅允许本机地址'})
      const url=new URL(req.url,'http://'+host)
      if(url.pathname==='/api/status')return respond(200,{enabled})
      if(url.pathname==='/api/wish'){
        if(!enabled||req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers['x-opengame']!=='1')return respond(403,{error:'DSH 未启用或来源不允许'})
        if(running)return respond(429,{error:'请等待上次调用结束'})
        const chunks=[]
        let size=0
        for await(const chunk of req){
          if((size+=chunk.length)>128000)return respond(413,{error:'请求太长'})
          chunks.push(chunk)
        }
        if(running)return respond(429,{error:'另一个任务正在进行'})
        running=true
        try{
          const {runWish}=await import('./agent.mjs')
          return respond(200,await runWish(JSON.parse(Buffer.concat(chunks).toString())))
        }catch{return respond(422,{error:'未得到有效提案，请核对模型授权、DSH 版本或换个说法'})}
        finally{running=false}
      }
      if(!['GET','HEAD'].includes(req.method))return respond(405,{})
      const path=decodeURIComponent(url.pathname.slice(1))||'index.html'
      if(!/^[a-zA-Z0-9_.\/-]+$/.test(path)||path.split('/').some(x=>x.startsWith('.')||!x))return respond(404,{})
      const type=path.endsWith('.webmanifest')?'application/manifest+json':mime(path)
      const data=await readFile(new URL(path,root))
      respond(200,data,type)
    }catch{respond(404,{error:'文件不存在'})}
  })
  return server.listen(port,'127.0.0.1')
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const server=startServer(Number(process.env.PORT||45321))
  server.once('listening',()=>console.log('OpenGame  http://127.0.0.1:'+server.address().port+'/'))
}

export { startServer }
