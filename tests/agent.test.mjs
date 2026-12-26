import test from 'node:test'
import assert from 'node:assert/strict'
import {makeTools,runWish} from '../agent.mjs'

test('DSH inspects the rules before proposing a branch',async()=>{
  const request={kind:'edit',wish:'加一条和平路线',game:{rules:{title:'山门',routes:[]}}}
  const route={id:'lamp',label:'收剑取灯',result:'赤霄让开。'}
  const tools=makeTools(request)
  assert.throws(()=>tools.invoke('game_trial',route))
  assert.throws(()=>tools.invoke('world_read',{}))
  assert.equal(tools.invoke('game_search',{query:'赤霄'}).path,'maps/gate.json')
  tools.invoke('game_trial',route)
  assert.deepEqual(tools.result().candidate,route)
  assert.equal(request.game.rules.routes.length,0)
})
test('a world proposal cannot edit the game or choose for the player',()=>{
  const game={month:3,likes:{lin:33,qinghe:40},place:'town'}
  const tools=makeTools({kind:'world',wish:'约青禾',game})
  assert.throws(()=>tools.invoke('world_invite',{}))
  tools.invoke('world_read',{})
  assert.throws(()=>tools.invoke('game_search',{}))
  assert.throws(()=>tools.invoke('world_invite',{person:'lin'}))
  tools.invoke('world_invite',{person:'qinghe'})
  assert.deepEqual(tools.result().candidate,{type:'invite',person:'qinghe'})
  assert.ok(!game.invite)
})
test('real DSH AgentLoop can use both tool sets with a scripted model',{skip:!process.env.OPENGAME_DSH_SRC},async()=>{
  const edit=await runWish({kind:'edit',wish:'让石虎让路',game:{rules:{title:'山门',routes:[]}}},[
    ['game_search',{query:'山门'}],['game_trial',{id:'lamp',label:'收剑取灯',result:'赤霄让开。'}]
  ])
  assert.deepEqual(edit.tools,['game_search','game_trial'])
  assert.equal(edit.candidate.id,'lamp')
  const world=await runWish({kind:'world',wish:'下月见青禾',game:{month:3,likes:{lin:33,qinghe:40},place:'town'}},[
    ['world_read',{}],['world_invite',{person:'qinghe'}]
  ])
  assert.equal(world.candidate.type,'invite')
})
