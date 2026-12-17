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
    <div class="jm-hero-copy">
      <p class="jm-eyebrow">Dartmouth College · Computer Science</p>
      <h1 id="jm-home-title">Jaden Moon</h1>
      <p class="jm-lede">
        I study reliable multimodal learning in wearable sensing and medical imaging. I ask which measurements drive a model’s predictions and when it should report a result, abstain, or collect more data.
      </p>
      <p class="jm-bio">
        I’m a Dartmouth senior working with <a href="https://web.cs.dartmouth.edu/people/andrew-thomas-campbell">Prof. Andrew T. Campbell</a> in the HealthX Lab.
        In summer 2026, I studied <a href="{{ '/research/#radiotherapy' | relative_url }}">radiotherapy contour evaluation</a> with Dr. Wei Liu at Mayo Clinic.
      </p>
      <p class="jm-bio">I’ve applied to PhD programs in computer science for Fall 2027.</p>

      <div class="jm-actions">
        <a class="jm-btn jm-btn-primary" href="{{ '/research/' | relative_url }}">Research</a>
        <a class="jm-btn" href="{{ '/publications/' | relative_url }}">Publications</a>
        <a class="jm-btn" href="{{ '/cv/' | relative_url }}">CV</a>
      </div>
      <div class="jm-socials">
        <a href="mailto:{{ site.data.socials.email }}">Email</a>
        <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}&amp;hl=en">Google Scholar</a>
        <a href="https://github.com/{{ site.data.socials.github_username }}">GitHub</a>
        <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}">LinkedIn</a>
      </div>
    </div>
    <div class="jm-portrait-wrap">
      <img class="jm-portrait" src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Portrait of Jaden Moon" width="500" height="625">
    </div>

  </section>

  <section class="jm-section" aria-labelledby="current-work-title">
    <div class="jm-section-heading"><h2 id="current-work-title">Current research</h2></div>
    <article class="jm-entry">
      <div class="jm-entry-meta">Honors thesis · In progress</div>
      <div>
        <h3>SensorAssess</h3>
        <p>Can a model predict how someone will answer a survey just from the question and the times when sensor data are available? I built SensorAssess to test what heart rate and step counts add. I’m also interested in how a model could decide whether another measurement is worth collecting before it sees the result.</p>
        <p class="jm-links"><a href="{{ '/research/#sensorassess' | relative_url }}">Thesis overview</a></p>
      </div>
    </article>
    <p class="jm-honor"><strong>Honorable Mention</strong> · 2026–2027 CRA Outstanding Undergraduate Researcher Award</p>
  </section>

  <section class="jm-section" aria-labelledby="selected-work-title">
    <div class="jm-section-heading"><h2 id="selected-work-title">Selected work</h2></div>
    <article class="jm-entry">
      <div class="jm-entry-meta">INTERSPEECH 2026</div>
      <div>
        <h3>Quality-aware fusion</h3>
        <p>Shuffling signal quality scores barely changed balanced accuracy on two datasets.</p>
        {% include paper_links.liquid key="moon2026qualityaware" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">UbiComp Companion 2026 · WellComp</div>
      <div>
        <h3>ReliaGate</h3>
        <p>On UBFC-Phys, ReliaGate reported more stress predictions at a lower error rate. On WESAD, pooled error fell while median error rose among participants who received predictions.</p>
        {% include paper_links.liquid key="moon2026reliagate" %}
      </div>
    </article>
    <article class="jm-entry">
      <div class="jm-entry-meta">December 2026 preprint</div>
      <div>
        <h3>AID-HR</h3>
        <p>An adaptive heart-rate estimator beat averaging, but a fixed combination of the signals did slightly better.</p>
        {% include paper_links.liquid key="moon2026averaging" %}
      </div>
    </article>
    <p class="jm-links"><a href="{{ '/publications/' | relative_url }}">All publications and preprints</a></p>
  </section>
</div>
