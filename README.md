# Customer Risk Detection Tool

Decision-support tool demonstrating CSM health scoring logic. Simulates how Customer Success Managers assess account risk using weighted signals and lifecycle-stage awareness.

---

## Problem It Demonstrates

CSMs evaluate customer health using multiple signals simultaneously. Same behavior (10 days no contact) means different things at different stages:
- **Onboarding:** Stalled setup (high risk)
- **Value Realization:** Self-sufficient customer (low risk)

This tool codifies that thinking into a scoring framework.

---

## How It Works

**Input 4 signals:**
- Days since last interaction
- Usage level (High/Medium/Low)
- Active complaint (Yes/No)
- Customer lifecycle stage

**Get 5 outputs:**
1. Risk level (Low/Medium/High)
2. Score breakdown (transparent math)
3. Primary risk driver
4. Stage-aware rationale
5. Action plan with 7-day timeline

---

## Scoring Logic

| Signal | Weight | Reasoning |
|--------|--------|-----------|
| Days inactive (15+) | +2 | Prolonged silence = relationship risk |
| Low usage | +2 | Product not embedded |
| Active complaint | +3 | Immediate escalation signal |
| Onboarding stage | +1 | Silence = stalled Time-to-Value |
| Mature stage | +1 | Renewal pressure increases expectations |

**Risk Classification:**  
0-1 = Low | 2-3 = Medium | 4+ = High

---

## Stage-Aware Actions

Same risk level triggers different actions based on stage:

**High Risk + Onboarding:**  
"Immediate hands-on intervention — stalled TTV"  
Timeline: Daily contact until activation

**High Risk + Mature:**  
"Executive escalation + QBR — renewal at risk"  
Timeline: War room + executive sponsor assignment

---

## What This Demonstrates

- CSM health scoring methodology (aligned with Gainsight/Totango frameworks)
- Lifecycle-stage awareness (signal interpretation changes by stage)
- Systematic decision-making (no subjective "I have a bad feeling" calls)

---

## Tech

HTML, CSS, Vanilla JavaScript  
No frameworks, no dependencies

---

## Context

Built to codify years of Customer Success experience into a reusable framework. Demonstrates how experienced CSMs assess risk across industries by combining signals, adjusting for lifecycle stage, and translating scores into systematic actions.

**Related tool:** [Follow-Up Ticker](https://github.com/infogurpreetgulati10-droid/followup-ticker) — a lightweight Chrome extension for tracking customer commitments