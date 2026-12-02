"""Weeple Logistics Calculator API from Python (pip install requests)."""
import requests

BASE = "https://www.weeple.in/api/v1"

# Truck freight estimate with the calculator's defaults, then CFT with your own numbers
print(requests.get(f"{BASE}/calculators/truck-freight-calculator/run").json()["results"][0])

res = requests.get(
    f"{BASE}/calculators/cft-calculator/run",
    params={"length": 24, "width": 18, "height": 18, "qty": 10, "dimUnit": "in"},
)
res.raise_for_status()
for r in res.json()["results"]:
    print(r["label"], "=", r["formatted"])

# Indian pincode lookup
pin = requests.get(f"{BASE}/pincodes", params={"q": "wagholi pune"}).json()
for match in pin.get("results", [])[:5]:
    print(match["pincode"], match.get("name") or match.get("office"), match["district"])
