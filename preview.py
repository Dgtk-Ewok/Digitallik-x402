"""Python 3.9+ · unsigned discovery only. No wallet or payment."""
import json, urllib.request, urllib.error

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def inspect_tool(name, body):
    if not name.isidentifier() or not name.isascii():
        raise ValueError("Invalid tool name")
    req = urllib.request.Request("https://digitallik-intelligence.roadking8188.workers.dev/api/v1/paid/" + name,
        data=json.dumps(body, allow_nan=False).encode(), headers={"User-Agent":"Digitallik-x402-preview/1.0 (+https://digitallik.pages.dev/agent-integration)","Content-Type":"application/json"})
    try:
        with urllib.request.build_opener(NoRedirect).open(req, timeout=12) as r:
            raise RuntimeError(f"Expected HTTP 402, got {r.status}")
    except urllib.error.HTTPError as err:
        if err.code != 402 or not err.headers.get("Payment-Required"):
            raise
        return {"status":402, "challenge_present":True, "paid":False}

if __name__ == "__main__":
    print(inspect_tool("calculate_ltv", {"btc_price_usd":60000,"collateral_btc":0.1,"loan_usd":1000}))