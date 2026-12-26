import {test} from 'node:test'
import assert from 'node:assert/strict'
import {proposal, applyAction, initial, play, validateRules} from '../web/qinglan/core.js'
import {readFile} from 'node:fs/promises'
const base=JSON.parse(await readFile(new URL('../web/qinglan/maps/gate.json',import.meta.url)))
test('new gate route coexists with combat and does not leak to original',()=>{
  const next=proposal(base,{id:'lamp',label:'收剑取灯',result:'石兽让开了山门。'})
  const gate=play(initial(),'gate',base)
  assert.throws(()=>play(gate,'lamp',base))
  assert.equal(play(gate,'lamp',next).passed,true)
  let fight=gate
  for(let i=0;i<3;i++)fight=play(fight,'hit',next,40)
  assert.equal(fight.passed,true)
  assert.equal(fight.boost,undefined)
  assert.throws(()=>proposal(next,{id:'hit',label:'x',result:'x'}))
})
test('event is pending until next month, invitation does not decide the choice',()=>{
 const start=initial()
 const waiting=applyAction(start,{type:'invite',person:'qinghe'})
 assert.equal(waiting.likes.qinghe,40)
 assert.throws(()=>applyAction(waiting,{type:'invite',person:'qinghe'}))
 const date=play(structuredClone(waiting),'month',base)
 assert.equal(date.place,'lantern')
 assert.equal(date.likes.qinghe,75)
 assert.ok(!date.partner)
 assert.ok(play(date,'confess',base).partner)
 assert.ok(!play(date,'walk',base).partner)
 assert.notEqual(play(start,'month',base).place,'lantern')
 assert.notEqual(play(applyAction(waiting,{type:'cancel'}),'month',base).place,'lantern')
 assert.equal(applyAction(start,{type:'affinity',person:'lin',value:38}).likes.lin,38)
 assert.equal(start.likes.lin,33)
})
