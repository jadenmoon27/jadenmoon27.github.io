---
layout: default
title: Publications
permalink: /publications/
full_width: true
body_class: jm-minimal-site
nav: true
nav_order: 2
description: Peer-reviewed publications, a non-archival workshop poster and preprints by Jaden Moon on wearable sensing and medical imaging.
---

<div class="jm-shell jm-page-shell">
  <header class="jm-page-header">
    <h1>Publications and preprints</h1>
  </header>

{% assign groups = site.data.cv.cv.sections.Publications | group_by: 'category' %}
{% for group in groups %}
{% case group.name %}
{% when 'Peer-reviewed publications' %}{% assign heading = 'archival-title' %}
{% when 'Non-archival workshop poster' %}{% assign heading = 'nonarchival-title' %}
{% when 'Preprints' %}{% assign heading = 'preprints-title' %}
{% else %}{% assign heading = group.name | slugify %}
{% endcase %}
<section class="jm-section" aria-labelledby="{{ heading }}">
<div class="jm-section-heading"><h2 id="{{ heading }}">{{ group.name | escape }}</h2></div>
{% for item in group.items %}
{% include publication.liquid work=item %}
{% endfor %}
</section>
{% endfor %}
</div>
