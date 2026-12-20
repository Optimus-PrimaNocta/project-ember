---
id: "energy-load-inventory"
title: "Understand watts and watt-hours"
tier: 3
department: "Energy & Electricity"
level: 4
category: "project-ember/energy-electricity"
difficulty: "beginner"
requires: []
time_to_learn: "30 minutes"
status: "draft"
risk: "low"
revision: 1
reviewed_by: []
summary: "Estimate energy demand using device ratings and operating time. This is arithmetic, not system design."
sources: ["https://www1.eere.energy.gov/education/pdfs/basics_intermediateenergyinfobook.pdf"]
---

## Overview

Power and energy are different quantities. Power describes the rate of energy use; energy describes the amount used over time. This distinction is fundamental to comparing off-grid energy needs.

## What You Need

- Notebook and calculator
- Manufacturer-stated device power ratings and estimated use durations

## Step by Step

1. Record a device’s stated power in watts (W). Do not open equipment or measure live wiring.
2. Record how many hours per day it would operate, and how many identical devices are included.
3. Multiply watts by hours by device count. The result is watt-hours (Wh) per day.
4. Repeat for each device and add the amounts. Divide by 1,000 to express the total in kWh.
5. Flag variable loads, standby losses and incomplete ratings. A real electrical system requires additional design and safety verification.

## Common Mistakes

- Confusing W with Wh.
- Adding device ratings without including operating hours.
- Using energy demand to infer cable size, fuse size or battery compatibility.

## Quick Reference

| Device (example) | Power | Time | Energy |
|---|---:|---:|---:|
| Lamp A | 5 W | 4 h | 20 Wh |
| Lamp B | 10 W | 3 h | 30 Wh |

Total = 50 Wh/day = 0.05 kWh/day.

## Practice

Use the Daily energy demand calculator to reproduce the two rows. Change the run time and compare the results.
