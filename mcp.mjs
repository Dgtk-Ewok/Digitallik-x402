// Node.js 24.2+ · list tools without calling them.
const url = 'https://digitallik-intelligence.roadking8188.workers.dev/mcp';
let session;
async function rpc(method, params, id) {
  const headers = {'Content-Type':'application/json',Accept:'application/json, text/event-stream'};
  if(session) headers['Mcp-Session-Id']=session;
  const response=await fetch(url,{method:'POST',redirect:'error',headers,
    body:JSON.stringify({jsonrpc:'2.0',id,method,params}),signal:AbortSignal.timeout(12000)});
  if(!response.ok) throw Error(method+' HTTP '+response.status);
  session=response.headers.get('mcp-session-id') || session;
  if(id===undefined) return;
  const data=await response.json();
  if(data.error || data.id!==id || !data.result) throw Error('Unexpected '+method+' response');
  return data.result;
}
await rpc('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'digitallik-preview',version:'1.0'}},1);
await rpc('notifications/initialized',{});
const {tools}=await rpc('tools/list',{},2);
console.table(tools.map(({name,description})=>({name,description})));