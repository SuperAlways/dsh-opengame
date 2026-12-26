import test from 'node:test'
import assert from 'node:assert/strict'
import {indexPackage, digest, Download, pathOf} from '../web/installer.js'

test('a package is identified by content and source, not title or file order', async () => {
  const files = {'index.html':new Blob(['hello']), 'map/a.json':new Blob(['1'])}
  const a = await indexPackage(files, 'local/demo')
  assert.equal(a.id, (await indexPackage({'map/a.json':files['map/a.json'], 'index.html':files['index.html']}, 'local/demo')).id)
  assert.notEqual(a.id, (await indexPackage(files, 'local/other')).id)
  assert.notEqual(a.id, (await indexPackage({...files,'map/a.json':new Blob(['2'])}, 'local/demo')).id)
  for (const key of ['../bad','/root','c:/boot','a\\b','%2e%2e/a','a//b','file?x','./x','x#y']) assert.throws(()=>pathOf(key))
  await assert.rejects(indexPackage({'a.html':files['index.html'],'b.html':files['index.html']},'x'))
})
