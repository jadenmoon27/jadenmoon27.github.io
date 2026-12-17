---
layout: default
title: Beyond Arithmetic Averaging
permalink: /research/beyond-arithmetic-averaging/
full_width: true
body_class: jm-minimal-site
description: On MAIBO, adaptive routing reduced heart-rate estimation error relative to averaging. The comparison with fixed fusion was inconclusive.
paper_key: moon2026averaging
paper_authors: ["Jaden Moon", "Yu Yvonne Wu", "Andrew T. Campbell"]
paper_date: "2026/12/11"
arxiv_id: "2612.18566"
---

{% assign study = site.data.cv.cv.sections.Publications | where: 'key', page.paper_key | first %}

<div class="jm-shell jm-page-shell jm-study">
  <header class="jm-page-header">
    <p class="jm-eyebrow">{{ study.publisher | escape }}</p>
    <h1>{{ study.title | escape }}</h1>
    <p class="jm-bio">{{ study.summary | escape | replace_first: 'Jaden Moon', '<strong>Jaden Moon</strong>' }}</p>
    {% include paper_links.liquid key="moon2026averaging" project=true %}
  </header>
  <section class="jm-section" aria-labelledby="baa-summary-title">
    <div class="jm-section-heading"><h2 id="baa-summary-title">What does adaptive routing add?</h2></div>
    <p>A heart-rate monitor can average two estimates, combine them with a fixed model or choose between them for each segment. We compared these approaches on 57,797 MAIBO segments from 1,086 participant IDs, keeping people separate across training and testing.</p>
    <p>Compared with averaging, the router reduced mean absolute error by 0.239 beats per minute. Fixed fusion reduced it by 0.254. The direct comparison was exploratory, and the interval for the difference included zero. We couldn’t tell which method had lower error.</p>
    <p>In the primary comparison, a policy selected on training data reduced mean absolute error by <strong>0.135 beats per minute</strong> relative to the router. Its advantage over fixed fusion came from a separate exploratory analysis.</p>
    <figure class="jm-result-figure">
      <a href="{{ '/assets/img/maibo-policy-comparison.png' | relative_url }}" title="Open the full-size MAIBO comparison figure">
        <img src="{{ '/assets/img/maibo-policy-comparison.png' | relative_url }}" width="937" height="662" loading="lazy" alt="Mean absolute error reductions in beats per minute for the selected policy versus the audited router. Overall 0.135, lying 0.122, sitting 0.109, standing 0.175.">
      </a>
      <figcaption><strong>Figure 1.</strong> Positive values favor the policy selected on training data. Bars show marginal 95% intervals based on participant clusters. Some participants contributed to more than one posture.</figcaption>
    </figure>
  </section>
  <section class="jm-section" aria-labelledby="baa-citation-title">
    <div class="jm-section-heading"><h2 id="baa-citation-title">Citation</h2></div>
    <p>Moon, J., Wu, Y. Y., and Campbell, A. T. (2026). <em>{{ study.title | escape }}.</em> <a href="{{ study.url | escape }}">arXiv:2612.18566</a>.</p>
  </section>
</div>
