<p align="center"><img src="logo.png" width="96" alt="Weeple"></p>

# Weeple Logistics Calculator API

A free REST API for logistics calculations: CFT and CBM, volumetric and chargeable weight, truck freight, part-load cost, container loading, Indian customs duty and GST, EOQ and other inventory formulas, unit converters, plus an Indian pincode lookup. It runs the same 251 calculators that power [weeple.in/tools](https://www.weeple.in/tools) and returns JSON.

- **Base URL:** `https://www.weeple.in/api/v1`
- **Docs:** [weeple.in/tools/api](https://www.weeple.in/tools/api)
- **OpenAPI 3:** [`openapi.json`](openapi.json) (live copy at https://www.weeple.in/api/v1/openapi.json)
- **Postman:** [`postman_collection.json`](postman_collection.json) or the [public workspace](https://www.postman.com/weeplein/weeple-logistics-api)
- **Auth:** none, no sign-up
- **Limits:** 60 requests a minute and 5,000 a day per IP address

## Quick start

```sh
curl "https://www.weeple.in/api/v1/calculators/cft-calculator/run?length=24&width=18&height=18&qty=10&dimUnit=in"
```

```json
{
  "calculator": "cft-calculator",
  "results": [
    { "label": "Total volume", "value": 45, "formatted": "45 CFT", "unit": "CFT", "primary": true },
    { "label": "Volume per box", "value": 4.5, "formatted": "4.5 CFT", "unit": "CFT" },
    { "label": "Total in CBM", "value": 1.27425809742, "formatted": "1.2743 m³", "unit": "m³" }
  ],
  "url": "https://www.weeple.in/tools/cft-calculator"
}
```

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/calculators?q=&category=` | List or search calculators |
| GET | `/categories` | Calculator categories |
| GET | `/calculators/{slug}` | Inputs, units, defaults, formula, JSON Schema and a ready-to-run example |
| GET | `/calculators/{slug}/run` | Run with inputs in the query string |
| POST | `/calculators/{slug}/run` | Run with `{"inputs": {...}, "currency": "INR"}` in the body |
| GET | `/pincodes?q=` | Indian pincode lookup by pincode, first digits or place name |
| GET | `/quote-link?from=&to=` | Prefilled Weeple transport quote link (nothing is booked) |
| GET | `/openapi.json` | OpenAPI description |

Every input is optional: anything you leave out uses the calculator's default. Unit inputs such as `dimUnit=in` or `weight__unit=lb` accept metric and imperial units.

## Calculators

| Category | Calculators | `category` id |
| --- | --- | --- |
| Volume & Weight | 19 | `volume-weight` |
| Road Transport & Fleet | 61 | `road-fleet` |
| Ocean & Container | 21 | `ocean-container` |
| Air, Courier & E-commerce | 23 | `air-courier` |
| Warehouse & Inventory | 38 | `warehouse-inventory` |
| Packing, Pallets & Moving | 20 | `packing-moving` |
| Trade, Customs & Costing | 27 | `trade-finance` |
| Unit Converters | 28 | `converters` |
| Emissions, Dates & Planning | 14 | `sustainability-planning` |

Some popular ones: [CFT](https://www.weeple.in/tools/cft-calculator), [CBM](https://www.weeple.in/tools/cbm-calculator), [volumetric weight](https://www.weeple.in/tools/volumetric-weight-calculator), [chargeable weight](https://www.weeple.in/tools/chargeable-weight-calculator), [truck freight](https://www.weeple.in/tools/truck-freight-calculator), [container load](https://www.weeple.in/tools/container-load-calculator), [Indian customs duty](https://www.weeple.in/tools/india-customs-duty-calculator), [EOQ](https://www.weeple.in/tools/eoq-calculator). Each calculator page shows its formula, a worked example and the matching API call.

## Examples

- [`examples/curl.sh`](examples/curl.sh)
- [`examples/javascript.mjs`](examples/javascript.mjs) (Node 18+ or the browser; CORS is open)
- [`examples/python.py`](examples/python.py)
- [`examples/google-sheets.gs`](examples/google-sheets.gs): a `=WEEPLE_CFT()` custom function for Google Sheets

## Rate limits and errors

Every response carries `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset` headers. Over the limit you get HTTP 429 with a `Retry-After` header. Errors share one shape, `{"error": {"code": "...", "message": "..."}}`, with status 400 (bad request), 404 (unknown calculator or endpoint) or 422 (inputs that cannot be calculated).

## Embed a calculator (no code)

Every calculator can also be embedded on a website as an iframe. Open any calculator on [weeple.in/tools](https://www.weeple.in/tools) and copy the code from its "Add this calculator to your website" section, or use this pattern:

```html
<iframe src="https://www.weeple.in/embed/cft-calculator" title="CFT Calculator" width="100%" height="760" style="border:0;max-width:760px" loading="lazy"></iframe>
<p style="font-size:13px">CFT Calculator by <a href="https://www.weeple.in/tools/cft-calculator">Weeple</a></p>
```

Swap `cft-calculator` for any slug from `/calculators`. The copied code also includes a small script that resizes the iframe to fit.

## AI assistants

The same calculators are available to Claude, ChatGPT, Cursor and other AI tools through the [Weeple MCP server](https://github.com/peeyushx/weeple-mcp) at `https://www.weeple.in/mcp`.

## About

Built and run by [Weeple Logistics](https://www.weeple.in), a door-to-door transport company in India. Results are estimates for planning; confirm final rates, taxes and rules with your carrier or the relevant authority.

The code samples, collection and OpenAPI file in this repository are MIT licensed.
