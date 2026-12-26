import {createRequire} from 'node:module'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {validateRules,proposal,verifyRules,applyAction} from './web/qinglan/core.js'

import {readFile} from 'node:fs/promises'
import {checkPlan} from './web/mobile.js'
const text={type:'string'},integer={type:'integer'}
function makeTools({kind,wish,game}){
  if(typeof wish!=='string'||!wish.trim()||wish.length>600)throw Error('请简短描述你的愿望')
  const specs=new Map(),tools=[]
  let inspected=false,candidate,summary
  const register=(name,description,parameters,execute)=>specs.set(name,{name,description,parameters,execute})
  if(kind==='mobile'){
    const m=game.stats
    if(!['fixed','device','missing'].includes(m.viewport)||!Number.isSafeInteger(m.buttons))throw Error('页面信息不完整')
    const info={viewport:m.viewport,buttons:m.buttons,canvas:!!m.canvas,hasPointer:!!m.hasPointer,hasSafeArea:!!m.hasSafeArea}
    register('mobile_inspect','检查视口和页面中的触控元素。仅返回布局特征。',{},()=>{
      inspected=true
      return info
    })
    register('mobile_trial','创建受限布局提案，mode 可选 flow 或 fit，target 可选 40、44 或 48。由玩家试玩并确认。',{mode:text,target:integer},args=>{
      if(!inspected)throw Error('请先检查布局')
      candidate=checkPlan(args)
      summary=(candidate.mode==='fit'?'画布适配':'内容重排')+' · 触控目标 '+candidate.target+' px'
      return {summary}
    })
  }else if(kind==='edit'){
    const base=validateRules(game.rules)
    register('game_search','检索游戏规则。用一个短关键词，空字符串列全部。',{query:text},({query})=>{
      const keywords='山门 赤霄 石虎 钟声 战斗 三剑 取灯 通关 和平 支线 选项 路线 '+JSON.stringify(base)
      if(!keywords.includes(query))return {found:false}
      inspected=true
      return {path:'maps/gate.json',rules:base,context:'三剑内击败石虎赤霄。另可新增不战过关的支线。'}
    })
    register('game_trial','在副本中增加过关选项。id 用小写英文，label 不超16字，result 不超240字。自动检查原战斗与新增路线。',{id:text,label:text,result:text},({id,label,result})=>{
      if(!inspected)throw Error('先检索游戏规则')
      const route={id,label,result}
      const check=verifyRules(proposal(base,route))
      summary=`${label} · ${check}`
      candidate=route
      return {summary}
    })
  }else if(kind==='world'){
    const state={month:game.month,place:game.place,invite:game.invite,likes:{lin:game.likes.lin,qinghe:game.likes.qinghe}}
    register('world_read','读取月份、场景、战斗与好感，qinghe 是沈青禾，lin 是林舟。',{},()=>{
      inspected=true
      return state
    })
    const suggest=(action,description)=>{
      if(!inspected)throw Error('先读当前进度')
      if(action.type==='attack'){
        if(state.place!=='gate'||!Number.isInteger(action.value)||action.value<1||action.value>100)throw Error('只允许战斗中设置 1 至 100')
      }else applyAction(state,action)
      candidate=action
      summary=description
      return {summary}
    }
    register('world_affinity','只调整指定人物好感。value 是 0 到 100 的目标整数。',{person:text,value:integer},({person,value})=>
      suggest({type:'affinity',person,value},`${person==='lin'?'林舟':'沈青禾'}的好感调至 ${value}`))
    register('world_invite','只能在三月为沈青禾安排四月邀约，赴约好感至少 75，由玩家自己选择是否表白。',{person:text},({person})=>
      suggest({type:'invite',person},'安排与沈青禾的四月灯会邀约，赴约时好感至少为 75'))
    register('world_attack','仅对本场试剑设置攻击力，value 为目标整数。',{value:integer},({value})=>suggest({type:'attack',value},`本场攻击调至 ${value}`))
  }else throw Error('不支持的操作')
  return {
    specs:[...specs.values()],
    invoke(name,args){
      if(!specs.has(name))throw Error('当前任务不可使用此工具')
      tools.push(name)
      return specs.get(name).execute(args)
    },
    result(){
      if(!candidate)throw Error('没有可供确认的提案')
      return {candidate,summary,tools}
    }
  }
}
async function runWish(input,script){
  const api=makeTools(input)
  const entry=resolve(process.env.OPENGAME_DSH_SRC,'packages/core/agent-loop')
  const local=createRequire(resolve(entry,'package.json'))
  const dsh=name=>import(pathToFileURL(local.resolve('@deepseek-ai/'+name)))
  const {Context}=await dsh('cordis')
  const {createUserMessage}=await dsh('dsh-llm')
  const {defineTool}=await dsh('dsh-tools')
  const {mountAgentLoopTestDependencies,mountAgentLoopTestHarness}=await dsh('dsh-agent-loop-testkit')
  const ctx=new Context()
  let timer,off
  try{
    const purpose=input.kind==='mobile'
      ?(await readFile(new URL('./skills/opengame-mobile/SKILL.md',import.meta.url),'utf8')).split('---\n').at(-1)
      :input.kind==='edit'
      ?'先检索游戏规则。检索不到请换关键词或列全部。按玩家要求新增一条过关路线并调用试改验证。不要代玩家采用。'
      :'先读取当前存档。只按用户指定的意愿提出一项调整。好感、邀约、攻击分别使用对应工具。不要替玩家表白。'
    await mountAgentLoopTestDependencies(ctx,{systemPrompt:{personaPrefix:purpose}})
    const harness=await mountAgentLoopTestHarness(ctx)
    for(const {name,description,parameters} of api.specs){
      ctx.tools.register(defineTool({
        name,description,parameters,
        output:{schema:text,render:(_,value)=>[{type:'text',text:value}]},
        async execute(args){
          try{return JSON.stringify(api.invoke(name,args))}
          catch(e){return JSON.stringify({error:e.message})}
        }
      }))
    }
    let route
    if(script){
      const {MockAdapter,toolCallResponse,textResponse}=await import(pathToFileURL(resolve(entry,'tests/mock-adapter.ts')))
      const responses=script.map(([name,args],i)=>()=>toolCallResponse('c'+i,name,args))
      ctx.llm.registerAdapter(['mock'],new MockAdapter([...responses,textResponse('结束')]))
      route={provider:'mock',model:'fixture'}
    }else{
      await ctx.plugin((await dsh('dsh-deepseek-auth')).default)
      await ctx.plugin(await dsh('dsh-llm-deepseek-api-key'))
      route={provider:'deepseek-official',model:process.env.OPENGAME_DSH_MODEL||'deepseek-flash'}
    }
    const agent=await harness.create('og-'+input.kind,route)
    const done=new Promise((ok,fail)=>{
      off=ctx.on('agent/status',({agent:subject,status})=>{
        if(subject===agent&&status==='idle')ok()
      })
      timer=setTimeout(()=>fail(Error('DSH 超时')),script?9000:120000)
    })
    agent.followup(createUserMessage({content:[{type:'text',text:input.wish}],source:{kind:'user'}}))
    await done
    const events=agent.session.snapshotEvents()
    const result=api.result()
    if(events.filter(e=>e.type==='tool/result').length!==result.tools.length||
      events.findLast(e=>e.type==='turn/end')?.data.reason.kind==='error')throw Error('DSH 未正常结束')
    return result
  }finally{
    clearTimeout(timer)
    off?.()
    await ctx.fiber.dispose()
  }
}

export { runWish, makeTools }
