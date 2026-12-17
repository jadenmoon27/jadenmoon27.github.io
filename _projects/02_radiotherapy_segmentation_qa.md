---
layout: page
title: Radiotherapy Segmentation Quality Assurance
card_title: Radiotherapy contour evaluation
description: Two studies using public datasets examine how to rank organ outlines and identify cases that require review.
importance: 3
category: research
related_publications: false
status: Two preprints under review
venue: IEEE ISBI 2027
status_kind: preprint
question: How can we compare organ outlines and identify cases that an automated check cannot evaluate?
tags:
  - Medical imaging
  - Quality assurance
  - Selective review
research_theme: Selective prediction
home_featured: false
card_size: standard
card_index: "03"
---

## Summer research at Mayo Clinic

From June to August 2026, I worked with [Dr. Wei Liu](https://www.mayo.edu/research/faculty/liu-wei-ph-d/bio-20035095) as a Summer Undergraduate Research Fellow at Mayo Clinic Comprehensive Cancer Center. I built evaluation pipelines for automatically generated organ outlines, keeping patients separate across training and testing.

## Follow-up studies

I worked with Caiwen Jiang, Songlin Zhao, and Dr. Liu on two follow-up studies using public datasets. I led evaluation design, implementation, analysis, and first-author writing.

### Ranking organ outlines with MedGemma

**Preprint · Under review at IEEE ISBI 2027**

On held-out HaN-Seg patients, predictors using MedGemma’s final hidden states ranked contours better than those using output probabilities. Without retraining, earlier visual features transferred better than the final states to 120 SegRap2023 patients. Structured image features remained competitive.

{% include paper_links.liquid key="moon2026medgemma" %}

### Identifying cases that need review

**Preprint · Under review at IEEE ISBI 2027**

Missing measurements could let a contour pass without evaluation. On held-out OpenKBP perturbations, an eligibility check routed all 544 such cases to review and preserved all 1,034 evaluable passes. Scores and the threshold stayed fixed.

{% include paper_links.liquid key="moon2026selectivereview" %}

These computational tests measure discrepancies against reference contours. Clinical safety remains untested.

[Back to Research]({{ '/research/' | relative_url }})
