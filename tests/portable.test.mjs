import test from 'node:test'
import assert from 'node:assert/strict'
import {indexPackage} from '../web/installer.js'
import {gameLink} from '../plugin/index.js'

test('a game may expose numbers without granting story control',async()=>{
  const fields=[{key:'score',label:'星星',min:0,max:1000}]
  const files={'index.html':new Blob(['abc'])}
  const g=await indexPackage(files,'local',{modifiers:fields})
  assert.deepEqual(g.modifiers,fields)
  assert.equal(g.rules,'')
  await assert.rejects(indexPackage(files,'local',{modifiers:[{...fields[0],key:'__proto__'}]}))
})
test('DSH Go forwards only an HTTPS link in the fragment',()=>{
  const url=new URL(gameLink('https://game.example/a/index.html?x=3'))
  assert.equal(url.search,'')
  assert.equal(new URLSearchParams(url.hash.slice(1)).get('import'),'https://game.example/a/index.html?x=3')
  assert.throws(()=>gameLink('file:///a'))
  assert.throws(()=>gameLink('javascript:alert(1)'))
})
