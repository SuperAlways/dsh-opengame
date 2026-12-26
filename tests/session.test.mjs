import test from 'node:test'
import assert from 'node:assert/strict'
import {Download,indexPackage} from '../web/installer.js'
import {newSession,update,ticket,record,restore} from '../web/session.js'

test('manual pause, failed verification and restart reuse only correct files',async()=>{
  const bodies={'index.html':new Blob(['game']), 'level':new Blob(['world']), 'extra':new Blob(['music'])}
  const pkg=await indexPackage(bodies,'test')
  pkg.files.find(f=>f.path==='level').phase='next'
  pkg.files.find(f=>f.path==='extra').phase='later'
  const cache=new Map(),requests=[]
  let bad=true
  const start=()=>new Download(pkg,{get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)},async f=>{
    requests.push(f.path)
    return bad&&f.path==='level'?new Blob(['wrong']):bodies[f.path]
  })
  await start().load('start')
  await assert.rejects(start().load(),/校验失败/)
  bad=false
  const c=new AbortController()
  await assert.rejects(start().load('later',c.signal,f=>{if(f.phase==='next')c.abort()}))
  await start().load()
  await start().load()
  assert.deepEqual(requests,['index.html','level','level','extra'])
})
test('restoration forks a fresh timeline and invalidates old replies',()=>{
  const save=newSession()
  const guard=ticket(save)
  const first=record(save,'起点')
  update(save,guard,{state:{hp:3}})
  assert.throws(()=>update(save,guard,{state:{hp:0}}))
  const later=ticket(save)
  restore(save,first)
  assert.equal(save.state,null)
  assert.equal(save.history.at(-1).state.hp,3)
  assert.throws(()=>update(save,later,{state:{hp:2}}))
  assert.throws(()=>update(newSession(),ticket(save),{boost:200}))
})
