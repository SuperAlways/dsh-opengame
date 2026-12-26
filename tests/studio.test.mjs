import test from 'node:test'
import assert from 'node:assert/strict'
import {makeTools,runWish} from '../agent.mjs'
import {template,reissue,change,guidePaths,publication,editorText} from '../web/studio.js'
import {indexPackage} from '../web/installer.js'
import {compatibility,availableEvents} from '../web/protocol.js'

test('native projects carry creation and play guidance, and distinct releases',async()=>{
  for(const kind of ['stars','inn']){
    const {files,info}=template({kind,title:'我的作品',reward:3})
    const g=await indexPackage(files,'x',info)
    assert.equal(g.protocolVersion,'0.1')
    for(const name of guidePaths(g,'remix'))assert.ok((await files[name].text()).length)
    assert.equal(guidePaths(g,'director').length,2)
    const next=await reissue(g,'1.1','第一章','direct')
    assert.equal(compatibility(g,next).action,'direct')
    assert.equal(g.release.id,next.release.previous)
    assert.notEqual(g.id,next.id)
    const move=availableEvents(g,{})[0]
    assert.equal(availableEvents(g,{[move.key]:move.value}).length,0)
  }
})
test('two edits use the last release and textarea CRLF normalization is reversible',async()=>{
  const {files,info}=template({kind:'inn',title:'小小客栈',reward:1})
  const a=await indexPackage(files,'x',info)
  const first={...a,base:a.id,release:{id:'copy-1'},lastPublication:publication(a)}
  const second={...first,base:'copy1',release:{id:'copy-2'},lastPublication:publication(first)}
  const next=await reissue(second,'1.2','新版','direct',publication(second))
  assert.equal(next.release.previous,a.release.id)
  assert.equal(compatibility(a,next).action,'direct')
  assert.equal(editorText('a\r\nb\r\nc'),'a\nb\nc')
})
test('single file change requires an unambiguous match and explicit inspection',()=>{
  const input={kind:'remix',wish:'增加奖励',game:{path:'index.html',text:'reward=1',guides:['世界观']}}
  const a=makeTools(input)
  const args={find:'reward=1',replace:'reward=2'}
  assert.throws(()=>a.invoke('project_change',args))
  assert.equal(a.invoke('project_read',{}).guides[0],'世界观')
  assert.throws(()=>a.invoke('project_change',{find:'none',replace:'4'}))
  a.invoke('project_change',args)
  assert.equal(change(input.game.text,a.result().candidate),'reward=2')
  assert.throws(()=>change('reward=1 reward=1',args))
  const b=makeTools({kind:'director',wish:'给我安排',game:{events:[{id:'rain',label:'下雨'}]}})
  b.invoke('director_read',{})
  assert.throws(()=>b.invoke('director_choose',{id:'all'}))
  assert.throws(()=>b.invoke('project_read',{}))
})
test('DSH AgentLoop creates, revises, compares and directs with scripted answers',{skip:!process.env.OPENGAME_DSH_SRC},async()=>{
  for(const [kind,game,read,write,args] of [
    ['create',{},'studio_inspect','studio_propose',{kind:'inn',title:'深夜客栈',reward:8}],
    ['remix',{path:'a',text:'abc'},'project_read','project_change',{find:'b',replace:'c'}],
    ['director',{events:[{id:'rain',label:'下雨'}]},'director_read','director_choose',{id:'rain'}],
    ['diff',{diff:'-1 +2'},'diff_read','diff_summary',{summary:'修改了数字'}]
  ]){
    const reply=await runWish({kind,wish:'帮我',game},[[read,{}],[write,args]])
    assert.deepEqual(reply.candidate,args)
  }
})
