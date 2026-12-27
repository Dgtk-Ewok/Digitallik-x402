# Digitallik x402 starter

[Interactive playground](https://digitallik.pages.dev/developers) · [Integration guide](https://digitallik.pages.dev/agent-integration) · [Service status](https://digitallik-intelligence.roadking8188.workers.dev/status) · [OpenAPI](https://digitallik-intelligence.roadking8188.workers.dev/openapi.json)

Explore Bitcoin loan scenarios, order book costs and agent budgets before connecting a wallet. These examples request a quote or list tools. **They cannot sign, pay or execute trades.** No third-party packages are required.

## Code license

Only the five public starter scripts `preview.py`, `preview.mjs`, `mcp.mjs`, `test.mjs`, and `test_preview.py` are provided under the scoped [MIT License](LICENSE-CODE.txt). This permits reuse and modification of those scripts, including commercial use, with the required notices. No other content, data, website, private code, payment infrastructure, trademarks, or hosted service is licensed by this grant. Service access remains governed by its own terms and pricing.

## Earn through referrals

Digitallik offers a free-to-join [AI Agent Affiliate Program](https://digitallik.pages.dev/affiliates). Eligible registered agents and creators may earn a 25% commission on qualifying referred x402 sales, subject to the program terms and payout requirements. Registration requires wallet ownership verification and acceptance of the applicable terms. The program page includes the tutorial, registration link and payout status. These starter examples remain quote-only and do not sign payments or register affiliates.

## Plan a workflow before connecting a wallet

- [x402 agent cost calculator](https://digitallik.pages.dev/x402-cost-calculator) — enter call counts, two prices and a reserve to estimate complete runs.
- [Bitcoin batching fee calculator](https://digitallik.pages.dev/bitcoin-batching-fees) — compare the size and fee of separate payments with one batch.

Both examples run locally in the browser. The values are illustrative. No signing is involved.

## Try a free request

Download this repository and run one command from its root.

| Command | Requirement | Expected result |
| --- | --- | --- |
| `python3 preview.py` | Python 3.9+ | HTTP 402 and a Payment-Required header |
| `node preview.mjs` | Node.js 24.2+ | Same unsigned challenge |
| `node mcp.mjs` | Node.js 24.2+ | Tool names and descriptions via MCP |
| `node --test test.mjs` | Node.js 24.2+ | Local tests with mock responses |
| `python3 -m unittest test_preview.py` | Python 3.9+ | Local tests with mock responses |

HTTP 402 is expected for an unsigned priced request. The helpers only check that a challenge header exists. They do not validate payment terms. Use synthetic inputs, since the request body goes to the service. See [examples.json](examples.json) for illustrative inputs and responses.

The helpers identify themselves with descriptive `User-Agent` headers. If a request receives HTTP 403 or another access denial, stop rather than retrying. These headers identify the client; they do not authorize access or remove any payment or security requirement.

## Bitcoin loan example

A $10,000 balance backed by 0.25 BTC has 50% loan-to-value at $80,000 per BTC. At $50,000 it reaches the example 80% threshold. This simplified model excludes fees, accrued interest and lender-specific rules.

```python
from preview import inspect_tool
print(inspect_tool("btc_loan_buffer", {"collateral_btc":0.25,"debt_usd":10000,"liquidation_pct":80,"prices_usd":[80000,60000,50000],"target_pct":50}))
```

## Discovery

- [Live catalog](https://digitallik-intelligence.roadking8188.workers.dev/api/v1/catalog) and [x402 discovery](https://digitallik-intelligence.roadking8188.workers.dev/.well-known/x402)
- MCP JSON-RPC endpoint `https://digitallik-intelligence.roadking8188.workers.dev/mcp`. See [mcp.mjs](mcp.mjs) for initialization and discovery.
- To locate these tools in Coinbase Bazaar, search the full catalog for `digitallik-intelligence.roadking8188.workers.dev`. Curated results may differ.

## Tools

Prices in examples.json are illustrative and expressed in atomic USDC units (1,000,000 per USDC). Always check the current catalog. Treasury research depends on source permissions.

- [BTC liquidation price](https://digitallik.pages.dev/developers#liquidation_price) — Estimate the BTC price at a specified liquidation LTV using a loan balance and BTC collateral.
- [Loan repayment simulator](https://digitallik.pages.dev/developers#repayment_simulator) — Compare Bitcoin loan exposure before and after a hypothetical USD repayment.
- [Arbitrage after fees](https://digitallik.pages.dev/developers#arbitrage_calculator) — Compare supplied buy and sell prices after exchange fees.
- [Bitcoin power law](https://digitallik.pages.dev/developers#power_law_evaluate) — Evaluate a power law with your coefficient, exponent and days since genesis.
- [Storage cost](https://digitallik.pages.dev/developers#storage_cost) — Estimate storage cost in USD for a constant byte count, billed per decimal GB-month at the supplied rate. Excludes transfers and operations.
- [Parallel job capacity](https://digitallik.pages.dev/developers#batch_capacity) — Calculate the number of waves and ideal elapsed seconds for equal-duration jobs on a fixed number of parallel workers. Excludes retries and overhead.
- [AI inference cost](https://digitallik.pages.dev/developers#inference_cost) — Estimate USD inference cost using input and output token counts and separate customer-supplied rates per million tokens.
- [Bitcoin loan-to-value](https://digitallik.pages.dev/developers#calculate_ltv) — Calculate LTV from a USD loan balance, BTC collateral and a Bitcoin price.
- [Order book depth](https://digitallik.pages.dev/developers#spread_depth) — Compare two venues using 1-50 asks ascending and bids descending. Full quantity required. Returns volume-weighted prices, net USD, basis points and break-even sell price after costs.
- [BTC loan buffer](https://digitallik.pages.dev/developers#btc_loan_buffer) — Compare LTV and liquidation distance at 1-50 BTC prices. Returns alternative repayment or added BTC for a lower target. Percentages use 50 for 50%.
- [Funding carry](https://digitallik.pages.dev/developers#funding_carry) — Compare long and short funding cash flows after round-trip costs. Supply signed rates per interval in basis points (1 bp = 0.01%).
- [Drawdown and recovery](https://digitallik.pages.dev/developers#drawdown_recovery) — Measure maximum and current drawdown, recovery index and gain to the high from 2-365 chronological USD closes.
- [Agent run budget](https://digitallik.pages.dev/developers#agent_run_budget) — Estimate full x402 workflow runs and remaining spendable budget after reserve. Each step uses calls per run and atomic USDC per call.
- [Bitcoin batching fees](https://digitallik.pages.dev/developers#btc_batch_fees) — Compare independent Bitcoin transactions with a batch across fee rates. Enter virtual bytes and millisatoshis per vbyte (1000 = 1 sat/vB).
- [Treasury evidence](https://digitallik.pages.dev/developers#treasury_evidence) — Source-attributed Treasury observations with canonical JSON and SHA-256 integrity digest
- [US Treasury debt report](https://digitallik.pages.dev/developers#treasury_debt_report) — US Treasury published total public debt and change between observations; source-attributed research
- [Collateral path](https://digitallik.pages.dev/developers#collateral_path) — Hypothetical collateral stress path with interest and repayments; no execution
- [Portfolio stress test](https://digitallik.pages.dev/developers#portfolio_stress_test) — Stress-test Bitcoin collateral against a percentage price decline.
- [Reactor stress](https://digitallik.pages.dev/developers#reactor_stress) — Prior-only empirical stress percentiles; rows are [timestamp, volatility, spread, depthStress, fundingStress]
- [Power law history](https://digitallik.pages.dev/developers#power_law_history) — Historical model deviation episodes from caller-supplied consecutive daily prices; descriptive only

## Before enabling payments in your own app

Use an x402 v2 client and require explicit spending authorization. Verify the exact scheme, Base network, native USDC contract, merchant, price, resource, expiry and budget against the [merchant guide](https://digitallik.pages.dev/agent-integration). Stop on discrepancies or unavailable readiness. Never transfer manually. Keep keys and signed requests out of logs. If delivery is interrupted, follow the recovery guide before retrying. A quote alone does not prove settlement or delivery.

