#!/bin/sh
# CFT of 10 cartons of 24 x 18 x 18 inches
curl "https://www.weeple.in/api/v1/calculators/cft-calculator/run?length=24&width=18&height=18&qty=10&dimUnit=in"

# Volumetric weight of a 50 x 40 x 30 cm parcel (divisor 5000), JSON body
curl -X POST "https://www.weeple.in/api/v1/calculators/volumetric-weight-calculator/run" \
  -H "Content-Type: application/json" \
  -d '{"inputs":{"length":50,"width":40,"height":30,"dimUnit":"cm","divisor":5000}}'

# Pincode lookup
curl "https://www.weeple.in/api/v1/pincodes?q=452001"
