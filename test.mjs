import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inspectTool} from './preview.mjs';
const tools=JSON.parse(readFileSync(new URL('./examples.json',import.meta.url)));
test('all examples are unsigned and match the endpoint',async t=>{
  assert.equal(new Set(tools.map(x=>x.id)).size,20);
  for(const tool of tools){
    t.mock.method(globalThis,'fetch',async (url,opts)=>{
      assert.equal(url,tool.url);
      assert.equal(opts.method,'POST');
      assert.deepEqual(JSON.parse(opts.body),tool.body);
      assert.deepEqual(Object.keys(opts.headers),['Content-Type']);
      return new Response(null,{status:402,headers:{'payment-required':'mock'}});
    });
    assert.equal((await inspectTool(tool.id,tool.body)).paid,false);
    t.mock.restoreAll();
  }
});
test('reject missing challenges and redirects',async t=>{
  for(const status of [200,302,402,503]){
    t.mock.method(globalThis,'fetch',async()=>new Response(null,{status}));
    await assert.rejects(inspectTool('calculate_ltv',{}));
    t.mock.restoreAll();
  }
  await assert.rejects(inspectTool('../invalid',{}));
});