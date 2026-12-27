// Node.js 24.2+ · unsigned discovery only. No wallet or payment.
export async function inspectTool(name, body) {
  if (!/^[a-z][a-z0-9_]*$/.test(name)) throw Error('Invalid tool name');
  const r = await fetch('https://digitallik-intelligence.roadking8188.workers.dev/api/v1/paid/' + name, {
    method:'POST', redirect:'error', signal:AbortSignal.timeout(12000),
    headers:{'Content-Type':'application/json','User-Agent':'Digitallik-x402-preview/1.0 (+https://digitallik.pages.dev/agent-integration)'}, body:JSON.stringify(body)
  });
  if (r.status !== 402 || !r.headers.get('payment-required'))
    throw Error('Expected an x402 challenge, got HTTP ' + r.status);
  return {status:402, challengePresent:true, paid:false};
}
if (import.meta.main) console.log(await inspectTool('calculate_ltv', {"btc_price_usd":60000,"collateral_btc":0.1,"loan_usd":1000}));
