---
layout: page
title: ReliaGate
description: When should a wearable device report a stress prediction?
importance: 2
category: research
related_publications: true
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

I compared two versions of the gate. Both used model confidence, signal quality, and agreement between sensors. One also used distances to training embeddings to measure how closely each example resembled the training data.

I evaluated the gates on WESAD, UBFC-Phys, EmpaticaE4Stress, and PhysioNetE4, keeping participants separate across training and testing.

## Evaluation

On UBFC-Phys, adding distances increased the share of predictions reported by **10.1 percentage points** and reduced the error rate among reported predictions by **5.6 percentage points**.

On WESAD, pooled error fell while the median error rate rose among participants who received predictions. The two measures give different weight to participants who receive many predictions.

## Status and contribution

I led the method development, implementation, evaluation, and first-author writing. The WellComp Workshop paper appeared in UbiComp Companion 2026 {% cite moon2026reliagate %}.

## Paper and reproducibility artifacts

The aggregate-only release lets readers check the reported results and trace how they were produced. It excludes raw wearable signals, participant identifiers, per-window predictions, embeddings, and model checkpoints.

[Back to Research]({{ '/research/' | relative_url }})
