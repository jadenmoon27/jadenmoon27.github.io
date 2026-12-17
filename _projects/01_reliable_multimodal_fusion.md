---
layout: page
title: Reliable Multimodal Fusion
card_title: Quality-aware fusion
description: Do models rely on signal quality scores when they combine information from multiple sources?
importance: 1
category: research
related_publications: true
project_paper: moon2026qualityaware
status: Published
venue: INTERSPEECH 2026
status_kind: published
question: Does a fusion model use the signal quality scores it receives?
metrics:
  - value: "25"
    label: runs per dataset
  - value: "2"
    label: multimodal datasets
tags:
  - Multimodal ML
  - Evaluation
  - Reliability
research_theme: Reliability diagnostics
home_featured: true
home_order: 1
card_size: standard
card_index: "01"
---

## Research question

A model can use signal quality scores to give a noisy sensor less weight. If it relies on those scores, what happens when the scores no longer match the examples?

## Approach

I kept the trained models and their other inputs fixed, then shuffled quality scores across test examples with all inputs present. This preserved the distribution of scores while breaking the link between each score and its original example.

I ran the test 25 times per dataset, holding out participants on StressID and videos on CMU-MOSEI.

## Outcome

Balanced accuracy barely changed on either dataset. Individual predictions could still change if gains on some examples offset losses on others.

On StressID, I also tested control scores designed to identify the correct predictor. Shuffling those scores reduced accuracy, showing that the test could detect reliance on an informative signal in that setting.

## My contribution

I designed the study, implemented the tests, analyzed the results and led the writing. The paper appeared in the proceedings of INTERSPEECH 2026, pp. 3842–3846 {% cite moon2026qualityaware %}.

## Paper and code

The public repository contains the code for the shuffling test. It excludes restricted datasets, raw files, embeddings, participant splits, and paper results.

[Back to Research]({{ '/research/' | relative_url }})
