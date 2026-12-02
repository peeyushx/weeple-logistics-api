// Node 18+ or any browser (CORS is open).
const BASE = "https://www.weeple.in/api/v1";

// 1. Find a calculator
const list = await (await fetch(`${BASE}/calculators?q=chargeable weight`)).json();
console.log(list.calculators.map((c) => c.slug));

// 2. Read its inputs
const details = await (await fetch(`${BASE}/calculators/cbm-calculator`)).json();
console.log(details.inputs.map((i) => `${i.id} (${i.type})`));

// 3. Run it
const res = await fetch(`${BASE}/calculators/cbm-calculator/run`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ inputs: { length: 60, width: 40, height: 40, dimUnit: "cm", qty: 25 } }),
});
const data = await res.json();
for (const r of data.results) console.log(`${r.label}: ${r.formatted}`);
console.log("Requests left this minute:", res.headers.get("RateLimit-Remaining"));
