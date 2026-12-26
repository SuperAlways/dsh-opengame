import test from 'node:test'
import assert from 'node:assert/strict'
import {indexPackage,identify,digest} from '../web/installer.js'
import {newSession} from '../web/session.js'
import {manifest,changes,compatibility,copySave} from '../web/protocol.js'

const files={'index.html':new Blob(['A']),'guide.md':new Blob(['B'])}
const origin='https://games.example/a/opengame.json'
const v1={title:'客栈',id:'tea',version:'1.0',protocolVersion:'0.1',release:{id:'r1',notes:'初版'},save:{mode:'managed',schemaVersion:1},
  creation:{guide:'guide.md',skills:['guide.md']},extensions:{optional:{text:'x'}},world:{index:'guide.md'}}
const v2={...v1,version:'2.0',release:{id:'r2',previous:'r1'},save:{mode:'managed',schemaVersion:2,compatibility:[
  {fromRelease:'r1',fromSchema:1,action:'migrate',rename:{cash:'gold'},defaults:{room:1},required:['gold']}]}}
const game=(info=v1,f=files)=>indexPackage(f,origin,info)
test('legacy manifests keep original identities, native fields survive serialization', async()=>{
  const a=await game({id:'tea'})
  const {id,family,source,...meta}=a
  assert.equal(id,await digest(JSON.stringify([family,meta])))
  const legacyId='11b3ca8f71d671a57c0e911b62b7786bffb165fa77f916974c113f475cef9e31'
  const existing={[legacyId]:{state:{score:6}}}
  assert.equal(existing[id].state.score,6)
  assert.equal(Object.keys(meta).length,9)
  const g=await game()
  assert.equal((await game({...v1,save:{schemaVersion:1,mode:'managed'}})).id,g.id)
  assert.deepEqual(g.creation,v1.creation)
  assert.deepEqual(g.extensions,v1.extensions)
  assert.deepEqual(await identify(manifest({...g,privateData:'secret'}),origin),g)
  assert.equal(manifest(g).source,undefined)
  assert.notEqual((await game({...v1,release:{id:'r1',notes:'新版说明'}})).id,g.id)
  for(const bad of [{protocolVersion:'5'},{creation:{guide:'missing.md'}},{save:{mode:'managed'}},
      {director:{events:[{key:'constructor'}]}},{save:{...v2.save,compatibility:[{action:'execute'}]}}]){
    await assert.rejects(game({...v1,...bad}))
  }
})
test('distinguish same number revisions, notes only, added and removed files',async()=>{
  const a=await game(),b=await game({...v1,creation:undefined,world:undefined},{'index.html':new Blob(['changed']),'new.js':new Blob(['N'])})
  assert.deepEqual(changes(a,b),{added:['new.js'],removed:['guide.md'],changed:['index.html']})
  assert.equal(compatibility(a,b).action,'unknown')
  assert.deepEqual(changes(a,await game(v2)),{added:[],removed:[],changed:[]})
})
test('only migrate a snapshot with an exact trusted version pair and keep the old save intact',async()=>{
  const a=await game(),b=await game(v2)
  const s=newSession({state:{cash:17},storage:{score:'5'}})
  const copy=copySave(a,b,s)
  assert.deepEqual(copy.state,{room:1,gold:17})
  copy.storage.score='new'
  assert.deepEqual(s.state,{cash:17})
  assert.equal(s.storage.score,'5')
  assert.notEqual(s.token,copy.token)
  assert.throws(()=>copySave(a,b,newSession({state:{cash:10,gold:2}})))
  assert.throws(()=>copySave(a,b,newSession({state:{other:3}})))
  assert.throws(()=>copySave(a,{...b,family:'other'},s,true))
  assert.equal(compatibility({...a,base:'fork'},b).action,'unknown')
  assert.equal(compatibility({...a,save:{...a.save,schemaVersion:8}},b).action,'unknown')
  const destination=async action=>game({...v2,save:{...v2.save,schemaVersion:1,compatibility:[{fromVersion:'1.0',fromSchema:1,action}]}})
  assert.equal(copySave(a,await destination('direct'),s).state.cash,17)
  const blocked=await destination('restart')
  assert.throws(()=>copySave(a,blocked,s,true))
  assert.throws(()=>copySave(a,{...b,save:undefined},s))
  assert.deepEqual(copySave(a,{...b,save:undefined},s,true).state,s.state)
})
