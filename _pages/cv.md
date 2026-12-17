---
layout: default
title: CV
permalink: /cv/
full_width: true
body_class: jm-minimal-site
nav: true
nav_order: 3
description: Curriculum vitae of Jaden (Minjae) Moon, Dartmouth College, B.A. in Computer Science expected June 2027.
---

{% assign cv_url = site.data.socials.cv_pdf | relative_url %}

<div class="jm-shell jm-page-shell">
  <header class="jm-page-header jm-cv-header">
    <h1>Jaden (Minjae) Moon</h1>
    <p class="jm-lede">Curriculum vitae · Updated December 2026 · 2 pages</p>
    <p class="jm-bio">
      Dartmouth College · B.A. in Computer Science, expected June 2027<br>
      Honors thesis in progress · <a href="{{ '/research/#sensorassess' | relative_url }}">SensorAssess</a>
    </p>
    <div class="jm-actions">
      <a class="jm-btn jm-btn-primary" href="{{ cv_url }}" target="_blank" rel="noopener noreferrer">Open PDF</a>
      <a class="jm-btn" href="{{ cv_url }}" download>Download PDF</a>
    </div>
  </header>
  <div class="jm-cv-frame-wrap">
    <iframe class="jm-cv-frame" loading="lazy" src="{{ cv_url }}" title="Jaden Moon’s curriculum vitae"></iframe>
  </div>
</div>
