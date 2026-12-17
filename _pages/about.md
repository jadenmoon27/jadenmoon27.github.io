---
layout: default
title: Home
permalink: /
full_width: true
body_class: jm-minimal-site
description: Jaden Moon studies reliable multimodal learning for wearable sensing and medical imaging at Dartmouth College.
---

<div class="jm-shell">
  <section class="jm-hero" aria-labelledby="jm-home-title">
    <div class="jm-intro">
      <div class="jm-identity">
        <p class="jm-eyebrow">Dartmouth College<span class="jm-separator"> · </span><span class="jm-field">Computer Science</span></p>
        <h1 id="jm-home-title">Jaden Moon</h1>
      </div>
      <div class="jm-hero-copy">
        <p class="jm-lede">I study reliable multimodal learning in wearable sensing and medical imaging. Which measurements drive a model’s predictions, and when is another measurement worth collecting?</p>
        <p class="jm-bio">I’m a senior working with <a href="https://faculty-directory.dartmouth.edu/andrew-thomas-campbell">Prof. Andrew T. Campbell</a> in Dartmouth’s HealthX Lab. At Mayo Clinic, I evaluated <a href="{{ '/research/#radiotherapy' | relative_url }}">radiotherapy contours</a> with <a href="https://www.mayo.edu/research/faculty/liu-wei-ph-d/bio-20035095">Dr. Wei Liu</a>.</p>
        <p class="jm-bio" id="current-work-title">My honors thesis, <a href="{{ '/research/#sensorassess' | relative_url }}">SensorAssess</a>, tests whether heart rate and step counts help predict survey responses beyond question text and data availability.</p>
        <p class="jm-bio jm-status">I’ve applied to PhD programs in computer science for Fall 2027.</p>
        <div class="jm-socials">
          <a class="jm-btn jm-btn-primary" href="{{ site.data.socials.cv_pdf | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Open Jaden Moon’s CV (PDF)">CV (PDF)</a>
          <a href="mailto:{{ site.data.socials.email }}">Email</a>
          <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en" aria-label="Google Scholar"><span class="jm-network">Google&nbsp;</span>Scholar</a>
          <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>
          <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}">LinkedIn</a>
        </div>
      </div>
    </div>
    <div class="jm-profile">
      <picture class="jm-portrait-wrap">
        {% if site.imagemagick.enabled %}
          <source type="image/webp" srcset="{{ '/assets/img/prof_pic-480.webp' | relative_url }} 480w, {{ '/assets/img/prof_pic-800.webp' | relative_url }} 800w" sizes="(max-width: 760px) 116px, 244px">
        {% endif %}
        <img class="jm-portrait" src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Portrait of Jaden Moon" width="500" height="625" fetchpriority="high">
      </picture>
      <p class="jm-honor"><strong>Honorable Mention</strong> <span>2026–2027 CRA Outstanding Undergraduate Researcher Award</span></p>
    </div>
  </section>

  <section class="jm-section" aria-labelledby="selected-work-title">
    <div class="jm-section-heading">
      <h2 id="selected-work-title">Selected work</h2>
      <a class="jm-index-link" href="{{ '/publications/' | relative_url }}">All publications and preprints</a>
    </div>
    <article class="jm-entry">
      <div class="jm-entry-meta">UbiComp Companion 2026 · WellComp</div>
      <div>
        <h3>When should a wearable report a stress prediction?</h3>
        <p>On UBFC-Phys, accounting for how closely each example resembled the training data allowed ReliaGate to report <strong>187 more predictions with 11 fewer errors</strong>. On WESAD, the overall error rate fell, but the median error rate rose among participants who received predictions.</p>
        {% include paper_links.liquid key="moon2026reliagate" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">INTERSPEECH 2026</div>
      <div>
        <h3>Do multimodal models use signal quality scores?</h3>
        <p>I shuffled signal quality scores across test examples. Balanced accuracy barely changed on either StressID or CMU-MOSEI. On StressID, accuracy did fall when I shuffled scores designed to identify which predictor was correct.</p>
        {% include paper_links.liquid key="moon2026qualityaware" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">Preprint · Under review at IEEE ISBI 2027</div>
      <div>
        <h3>Can an organ outline pass a check without enough data?</h3>
        <p>In a test on deliberately altered OpenKBP organ outlines, missing measurements let <strong>544 cases pass without evaluation</strong>. Checking for missing data first sent all 544 for review and preserved all 1,034 passes with sufficient data.</p>
        {% include paper_links.liquid key="moon2026selectivereview" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">December 2026 preprint</div>
      <div>
        <h3>Does adaptive routing improve heart-rate estimates?</h3>
        <p>On MAIBO, a router that chose an estimate for each time segment beat simple averaging. Its comparison with a single model combining both sensors was inconclusive. A separate policy selected on training data reduced mean absolute error by 0.135 beats per minute relative to the router.</p>
        {% include paper_links.liquid key="moon2026averaging" %}
      </div>
    </article>
  </section>
</div>
