import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inspectTool} from './preview.mjs';
import {listTools} from './mcp.mjs';
const tools=JSON.parse(readFileSync(new URL('./examples.json',import.meta.url)));
test('all examples are unsigned and match the endpoint',async t=>{
  assert.equal(new Set(tools.map(x=>x.id)).size,20);
  for(const tool of tools){
    t.mock.method(globalThis,'fetch',async (url,opts)=>{
      assert.equal(url,tool.url);
      assert.equal(opts.method,'POST');
      assert.deepEqual(JSON.parse(opts.body),tool.body);
      assert.deepEqual(opts.headers,{'Content-Type':'application/json','User-Agent':'Digitallik-x402-preview/1.0 (+https://digitallik.pages.dev/agent-integration)'});
      assert.equal(opts.redirect,'error');
      return new Response(null,{status:402,headers:{'payment-required':'mock'}});
    });
    assert.equal((await inspectTool(tool.id,tool.body)).paid,false);
    t.mock.restoreAll();
  }
});
test('reject missing challenges and redirects',async t=>{
  for(const status of [200,302,402,403,503]){
    t.mock.method(globalThis,'fetch',async()=>new Response(null,{status}));
    await assert.rejects(inspectTool('calculate_ltv',{}));
    t.mock.restoreAll();
  }
  await assert.rejects(inspectTool('../invalid',{}));
});
test('MCP discovery identifies itself, preserves session and never calls tools',async t=>{
  const methods=[];
  t.mock.method(globalThis,'fetch',async (url,opts)=>{
    assert.equal(url,'https://digitallik-intelligence.roadking8188.workers.dev/mcp');
    assert.equal(opts.method,'POST');
    assert.equal(opts.redirect,'error');
    const body=JSON.parse(opts.body);
    methods.push(body.method);
    assert.deepEqual(opts.headers,{'Content-Type':'application/json',Accept:'application/json, text/event-stream',
      'User-Agent':'Digitallik-mcp-discovery/1.0 (+https://digitallik.pages.dev/agent-integration)',...(methods.length>1?{'Mcp-Session-Id':'fixture-session'}:{})});
    if(body.method==='initialize') return Response.json({jsonrpc:'2.0',id:1,result:{protocolVersion:'2025-03-26'}},{headers:{'Mcp-Session-Id':'fixture-session'}});
    if(body.method==='notifications/initialized') return new Response(null,{status:202});
    if(body.method==='tools/list') return Response.json({jsonrpc:'2.0',id:2,result:{tools:[{name:'calculate_ltv',description:'fixture'}]}});
    assert.fail('Unexpected MCP method '+body.method);
  });
  assert.deepEqual(await listTools(),[{name:'calculate_ltv',description:'fixture'}]);
  assert.deepEqual(methods,['initialize','notifications/initialized','tools/list']);
});
test('MCP stops without retrying on HTTP 403',async t=>{
  let calls=0;
  t.mock.method(globalThis,'fetch',async()=>{calls++;return new Response(null,{status:403});});
  await assert.rejects(listTools(),/initialize HTTP 403/);
  assert.equal(calls,1);
});

