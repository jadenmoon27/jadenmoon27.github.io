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
        <p>How well can a model predict a survey response from the question and the times when sensor data are available? I built SensorAssess to test what heart rate and step counts add to that baseline. Separate tests hold out participants, groups of related questions, or entire questionnaires.</p>
        <p><strong>Pilot finding.</strong> I tested the model on questions it hadn’t seen in training. Adding numerical values to the descriptions of sensor summaries slightly reduced prediction error. I saw this in all three runs, which began from the same model.</p>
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
        <p>I shuffled signal quality scores across test examples with all inputs present. The trained models and their other inputs stayed fixed. Balanced accuracy barely changed on either StressID or CMU-MOSEI. On StressID, accuracy fell when I repeated the test with scores designed to identify the correct predictor.</p>
        {% include paper_links.liquid key="moon2026qualityaware" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">UbiComp Companion 2026 (WellComp Workshop)</div>
      <div>
        <h3>When should the model report a prediction?</h3>
        <p>I tested whether ReliaGate could make better reporting decisions by measuring how closely each example resembled the training data. On UBFC-Phys, adding this measure increased the share of stress predictions reported by 10.1 percentage points and reduced the error rate among them by 5.6 percentage points. On WESAD, the overall error rate fell, but the median error rate rose among participants who received predictions.</p>
        {% include paper_links.liquid key="moon2026reliagate" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">NeurIPS 2026 Trust-AI-Eval Workshop · Non-archival poster</div>
      <div>
        <h3>Can the study support its claims?</h3>
        <p>I built GateAudit-TS to check a study plan before anyone looks at test results. It asks whether the target improvement is possible and whether the study has enough participants to detect it. Even when each comparison had enough statistical power on its own, the chance of detecting all the required improvements could remain uncertain.</p>
        {% include paper_links.liquid key="moon2026gateaudit" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">AID-HR · December 2026 preprint</div>
      <div>
        <h3>Does adaptive routing help?</h3>
        <p>A router chooses how to estimate heart rate for each time segment. For MAIBO participants held out of training, the router reduced error compared with simple averaging. Its comparison with a fixed model combining both sensors was inconclusive. A separate policy selected on training data reduced mean absolute error by 0.135 beats per minute relative to the router.</p>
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
        <p>I tested which parts of MedGemma helped rank organ outlines against a reference. For HaN-Seg patients held out of training, the model’s final internal representations gave better rankings than its output probabilities. When I tested the same predictors on 120 SegRap2023 patients without retraining, features from earlier visual layers worked better than the final representations. Structured image features remained competitive.</p>
        {% include paper_links.liquid key="moon2026medgemma" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">Under review at IEEE ISBI 2027</div>
      <div>
        <h3>Identifying cases that need review</h3>
        <p>When measurements were missing, some organ outlines passed an automated check without being evaluated. I tested a rule that first checks whether the required measurements are available. On the OpenKBP test set of deliberately altered outlines, this rule sent all 544 unevaluated cases for review and preserved all 1,034 passes with sufficient data. The scores and threshold stayed fixed.</p>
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
        <p>I fine-tuned Llama 3.1 8B Instruct using QLoRA on AWS SageMaker. I compared its responses with those of the original model on 1,753 Therabot examples held out of training to see when each model lost track of the conversation.</p>
        <p class="jm-links"><a href="{{ '/projects/03_therapeutic_dialogue_llm/' | relative_url }}">Therabot project</a></p>
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">Dartmouth · Course research</div>
      <div>
        <h3>LDASeg</h3>
        <p>Several outlines can be plausible for the same medical image. I helped evaluate how accurately our latent diffusion model drew those outlines and how well it captured the variation between them.</p>
        <p class="jm-links"><a href="{{ '/projects/04_ldaseg/' | relative_url }}">LDASeg project</a></p>
      </div>
    </article>
  </section>
</div>
