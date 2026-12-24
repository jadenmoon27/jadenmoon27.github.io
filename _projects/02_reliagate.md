---
layout: page
title: ReliaGate
description: When should a wearable device report a stress prediction?
importance: 2
category: research
related_publications: true
project_paper: moon2026reliagate
status: Published
venue: UbiComp Companion 2026 (WellComp Workshop)
status_kind: published
question: Can a model report more stress predictions while reducing errors among the predictions it reports?
metrics:
  - value: "+10.1 pp"
    label: share reported on UBFC-Phys
  - value: "−5.6 pp"
    label: error among reported predictions on UBFC-Phys
  - value: "4"
    label: public datasets
tags:
  - Selective prediction
  - Wearables
  - Distribution shift
research_theme: Selective prediction
home_featured: true
home_order: 2
card_size: standard
card_index: "02"
---

## Research question

A stress model may be accurate on average yet make frequent errors for particular people. I built ReliaGate to decide when to report a prediction while leaving the prediction itself unchanged.

## Method

I compared two versions of ReliaGate. Both used model confidence, signal quality and agreement between sensors. One also measured how closely each example resembled the training data. To calculate that similarity, I measured distances between the representations the model learned for each example.

I tested both versions on WESAD, UBFC-Phys, EmpaticaE4Stress and PhysioNetE4. In each evaluation, I kept participants separate across training and testing.

## Evaluation

On UBFC-Phys, the version that considered similarity to the training data reported 1,244 predictions with 318 errors. The other reported 1,057 with 329 errors. The share of predictions reported rose by **10.1 percentage points**, and the error rate among reported predictions fell by **5.6 percentage points**.

On WESAD, the overall error rate fell, but the median error rate rose among participants who received predictions. The overall rate gives more weight to people who receive more predictions. The median counts each person once.

## Status and contribution

I developed and implemented ReliaGate, evaluated it and led the writing. The WellComp Workshop paper appeared in UbiComp Companion 2026, pp. 2528–2534 {% cite moon2026reliagate %}.

## Paper and reproducibility artifacts

The public repository includes summary results and code for checking them. It excludes raw signals, participant identifiers, individual predictions, learned representations and model checkpoints.

[Back to Research]({{ '/research/' | relative_url }})
