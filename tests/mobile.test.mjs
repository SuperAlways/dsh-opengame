import test from 'node:test'
import assert from 'node:assert/strict'
import {inspectLayout,adaptLayout} from '../web/mobile.js'
import {makeTools,runWish} from '../agent.mjs'

const html=`<!doctype html><meta name="viewport" content="width=1200"><style>button{height:22px}</style>
<canvas width="1000" height="550"></canvas><button>挥剑</button><script>const a="<head>"</script>`
test('a mobile adaptation keeps the original controls and scripts, and can be retuned',()=>{
  const metrics=inspectLayout(html)
  assert.equal(metrics.viewport,'fixed')
  assert.equal(metrics.canvas,true)
  const one=adaptLayout(html,{target:48,mode:'fit'})
  assert.match(one,/width=device-width/)
  assert.ok(one.includes('<button>挥剑</button>')&&one.includes('const a="<head>"'))
  assert.ok(one.includes('48px'))
  assert.equal(adaptLayout(one,{target:48,mode:'fit'}),one)
  const two=adaptLayout(one,{target:44,mode:'flow'})
  assert.equal((two.match(/<style id="opengame-mobile"/g)||[]).length,1)
  assert.throws(()=>adaptLayout(html,{target:999,mode:'fit'}))
  assert.throws(()=>adaptLayout(html,{target:44,mode:'<script>'}))
})
test('DSH receives measurements, inspects them, then proposes a bounded preset',()=>{
  const stats=inspectLayout(html)
  const t=makeTools({kind:'mobile',wish:'小屏幕按钮按不到',game:{stats}})
  const patch={target:48,mode:'fit'}
  assert.throws(()=>t.invoke('mobile_trial',patch))
  assert.throws(()=>t.invoke('world_read',{}))
  assert.equal(t.invoke('mobile_inspect',{}).viewport,'fixed')
  assert.throws(()=>t.invoke('mobile_trial',{...patch,target:500}))
  t.invoke('mobile_trial',patch)
  assert.deepEqual(t.result().candidate,patch)
  assert.equal(JSON.stringify(stats).includes('挥剑'),false)
})
test('scripted DSH runs the mobile edit loop',{skip:!process.env.OPENGAME_DSH_SRC},async()=>{
  const r=await runWish({kind:'mobile',wish:'横屏按不到出剑',game:{stats:inspectLayout(html)}},[
    ['mobile_inspect',{}],['mobile_trial',{target:48,mode:'fit'}]
  ])
  assert.deepEqual(r.tools,['mobile_inspect','mobile_trial'])
})
