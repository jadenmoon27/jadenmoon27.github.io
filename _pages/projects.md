---
layout: default
title: Research
permalink: /research/
full_width: true
body_class: jm-minimal-site
nav: true
nav_order: 1
description: When is another measurement worth collecting? Jaden Moon studies how heart rate and step counts help predict survey responses in SensorAssess.
---

<div class="jm-shell jm-page-shell">
  <header class="jm-page-header">
    <p class="jm-eyebrow">Research</p>
    <h1>When is another measurement worth collecting?</h1>
    <nav class="jm-links jm-jump" aria-label="Research topics">
      <a href="#sensorassess">SensorAssess</a>
      <a href="#accepted-work-title">Wearable sensing</a>
      <a href="#radiotherapy">Medical imaging</a>
      <a href="#additional-research-title">Earlier work</a>
    </nav>
  </header>

  <section class="jm-section" aria-labelledby="current-research-title">
    <div class="jm-section-heading"><h2 id="current-research-title">Current research</h2></div>
    <article class="jm-entry" id="sensorassess">
      <div class="jm-entry-meta">Dartmouth honors thesis in progress</div>
      <div>
        <h3>SensorAssess</h3>
        <p>Can a model predict someone’s survey response using only the question and the times when sensor data are available? I built SensorAssess to test what heart rate and step counts add to that baseline. Three separate tests hold out new participants, families of related questions, or entire questionnaires.</p>
        <p><strong>What I want to study next.</strong> Suppose a watch already knows someone’s step count. Would measuring heart rate improve the prediction enough to justify the cost? I want to estimate that benefit before collecting the measurement and test whether the estimate transfers to new people and tasks.</p>
      </div>
    </article>
  </section>

  <section class="jm-section" aria-labelledby="accepted-work-title">
    <div class="jm-section-heading">
      <h2 id="accepted-work-title">Wearable sensing and evaluation</h2>
      <p class="jm-eyebrow">HealthX Lab</p>
    </div>
    <article class="jm-entry">
      <div class="jm-entry-meta">INTERSPEECH 2026</div>
      <div>
        <h3>Does the model use signal quality?</h3>
        <p>I kept the models and inputs fixed and shuffled quality scores across fully observed test examples. Balanced accuracy barely changed on StressID and CMU-MOSEI. On StressID, accuracy fell when I shuffled control scores designed to identify the correct predictor.</p>
        {% include paper_links.liquid key="moon2026qualityaware" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">UbiComp Companion 2026 (WellComp Workshop)</div>
      <div>
        <h3>When should the model report a prediction?</h3>
        <p>ReliaGate decides whether to report a stress prediction without changing the prediction itself. I compared two versions of the gate on UBFC-Phys. The version that used distances to training embeddings increased the share reported by 10.1 percentage points and reduced the error rate among reported predictions by 5.6 points. On WESAD, pooled error fell while the median error rate rose among participants who received predictions.</p>
        {% include paper_links.liquid key="moon2026reliagate" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">NeurIPS 2026 Trust-AI-Eval Workshop · Non-archival poster</div>
      <div>
        <h3>Can the study support its claims?</h3>
        <p>I built GateAudit-TS to check whether targets are attainable, participant counts are sufficient and statistical power is adequate before examining test results. Even when each comparison met its power target, the chance that all would succeed could remain uncertain.</p>
        {% include paper_links.liquid key="moon2026gateaudit" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">AID-HR · December 2026 preprint</div>
      <div>
        <h3>Does adaptive routing help?</h3>
        <p>On held-out MAIBO participants, the adaptive router reduced error relative to averaging. The direct comparison with fixed fusion was inconclusive. A separate policy selected on training data reduced mean absolute error by 0.135 beats per minute relative to the router.</p>
        {% include paper_links.liquid key="moon2026averaging" %}
      </div>
    </article>
  </section>

  <section class="jm-section" aria-labelledby="radiotherapy">
    <div class="jm-section-heading">
      <h2 id="radiotherapy">Radiotherapy contour evaluation</h2>
      <p class="jm-eyebrow">Mayo Clinic</p>
    </div>
    <article class="jm-entry">
      <div class="jm-entry-meta">Under review at IEEE ISBI 2027</div>
      <div>
        <h3>Ranking organ outlines</h3>
        <p>On held-out HaN-Seg patients, predictors using MedGemma’s final hidden states ranked contours better than those using output probabilities. Without retraining, earlier visual features transferred better to 120 SegRap2023 patients. Structured image features remained competitive.</p>
        {% include paper_links.liquid key="moon2026medgemma" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">Under review at IEEE ISBI 2027</div>
      <div>
        <h3>Identifying cases that need review</h3>
        <p>Missing measurements could let a contour pass without evaluation. On held-out OpenKBP perturbations, an eligibility check routed all 544 such cases to review and preserved all 1,034 evaluable passes. Scores and the threshold stayed fixed.</p>
        {% include paper_links.liquid key="moon2026selectivereview" %}
      </div>
    </article>
  </section>

  <section class="jm-section" aria-labelledby="additional-research-title">
    <div class="jm-section-heading"><h2 id="additional-research-title">Earlier research</h2></div>
    <article class="jm-entry">
      <div class="jm-entry-meta">AIM HIGH Lab · 2025</div>
      <div>
        <h3>Therapeutic dialogue</h3>
        <p>I built QLoRA training and inference pipelines for Llama 3.1 8B Instruct on AWS SageMaker. I compared the original and fine-tuned models on 1,753 held-out Therabot examples to identify when responses lost track of the conversation.</p>
        <p class="jm-links"><a href="{{ '/projects/03_therapeutic_dialogue_llm/' | relative_url }}">Therabot project</a></p>
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">Dartmouth · Course research</div>
      <div>
        <h3>LDASeg</h3>
        <p>When more than one organ outline is plausible, how well can a model represent that variation? I helped evaluate the quality and diversity of segmentations generated by our latent diffusion model.</p>
        <p class="jm-links"><a href="{{ '/projects/04_ldaseg/' | relative_url }}">LDASeg project</a></p>
      </div>
    </article>
  </section>
</div>
