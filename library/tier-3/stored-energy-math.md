---
id: "stored-energy-math"
title: "Estimate ideal runtime from known usable energy"
tier: 3
department: "Energy & Electricity"
level: 4
category: "project-ember/energy-electricity"
difficulty: "intermediate"
requires: ["energy-load-inventory"]
time_to_learn: "25 minutes"
status: "draft"
risk: "low"
revision: 1
reviewed_by: []
summary: "Use an abstract energy budget to estimate runtime; no battery wiring or charging guidance."
sources: ["https://www1.eere.energy.gov/education/pdfs/basics_intermediateenergyinfobook.pdf"]
---

## Overview

If usable energy is known in watt-hours and power is assumed constant, dividing energy by the load estimates an ideal operating duration. This does not establish whether a battery is suitable or safe.

## What You Need

- Known stated usable energy in Wh
- A steady hypothetical load in watts
- Calculator

## Step by Step

1. Write down a known usable-energy figure; do not treat nominal raw capacity as usable capacity.
2. Write down the steady power demand in watts. A zero load is not a valid divisor.
3. Divide usable Wh by W. The answer is hours in an ideal steady-load model.
4. Record the assumptions. Conversion losses, temperature, changing loads and device limits can reduce actual runtime.
5. Stop at the calculation. Consult qualified electrical guidance before selecting or connecting real components.

## Common Mistakes

- Assuming nameplate energy and usable energy are interchangeable.
- Predicting runtime for critical equipment using an ideal estimate.
- Treating the result as permission to discharge or connect a battery.

## Quick Reference

Example with fictitious values: 120 Wh ÷ 15 W = 8 ideal hours. The estimate is not a specification for any battery.

## Practice

Enter the fictitious values in the Stored energy duration calculator. Double the load and observe that ideal duration halves.
