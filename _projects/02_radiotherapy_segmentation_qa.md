---
layout: page
title: Radiotherapy Segmentation Quality Assurance
card_title: Radiotherapy contour evaluation
description: Two studies using public datasets examine how to rank organ outlines and identify cases that require review.
importance: 3
category: research
related_publications: false
project_preprints:
  - key: moon2026medgemma
    label: MedGemma preprint
  - key: moon2026selectivereview
    label: Selective review preprint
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

We tested which information from MedGemma best predicted how closely organ outlines matched a reference. For HaN-Seg patients held out of training, the model’s final hidden states gave better rankings than its output probabilities. When we tested the same predictors on 120 SegRap2023 patients without retraining, features from earlier visual layers worked better than the final states. Structured image features remained competitive.

{% include paper_links.liquid key="moon2026medgemma" %}

### Identifying cases that need review

**Preprint · Under review at IEEE ISBI 2027**

We deliberately altered organ outlines from OpenKBP to test an automated check. Some outlines passed even though missing measurements prevented evaluation. We added a rule to check for those measurements first. In the test set, it sent all 544 unevaluated cases for review and preserved all 1,034 passes with sufficient data. The scores and threshold stayed fixed.

{% include paper_links.liquid key="moon2026selectivereview" %}

These computational tests measure discrepancies against reference contours. Clinical safety remains untested.

[Back to Research]({{ '/research/' | relative_url }})
