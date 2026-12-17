---
layout: default
title: Beyond Arithmetic Averaging
permalink: /research/beyond-arithmetic-averaging/
full_width: true
body_class: jm-minimal-site
description: On MAIBO, adaptive routing reduced heart-rate estimation error relative to averaging, but a fixed combination of signals reduced it slightly more.
---

{% assign study = site.data.cv.cv.sections.Publications | where: 'key', 'moon2026averaging' | first %}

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
    <p>Compared with averaging, the router reduced mean absolute error by 0.239 beats per minute. Fixed fusion reduced it by 0.254. Comparing the router only with averaging would have overstated its benefit.</p>
    <p>In the primary comparison, a policy selected on training data reduced error by 0.135 beats per minute relative to the router. Its advantage over fixed fusion came from a separate exploratory analysis.</p>
  </section>
  <section class="jm-section" aria-labelledby="baa-citation-title">
    <div class="jm-section-heading"><h2 id="baa-citation-title">Citation</h2></div>
    <p>Moon, J., Wu, Y. Y., and Campbell, A. T. (2026). <em>{{ study.title | escape }}.</em> <a href="{{ study.url | escape }}">arXiv:2612.18566</a>.</p>
  </section>
</div>
