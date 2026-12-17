---
layout: page
title: Resource-Efficient LLM Adaptation for Therapeutic Dialogue
card_title: Therapeutic dialogue adaptation
description: Comparing the original and fine-tuned Llama 3.1 8B Instruct models on 1,753 held-out Therabot examples.
importance: 4
category: research
related_publications: false
status: Prior research
venue: AIM HIGH Lab, Dartmouth College
status_kind: prior
question: When does a language model lose track of a therapeutic conversation?
metrics:
  - value: "1,753"
    label: held-out Therabot examples
  - value: "4-bit"
    label: quantization
tags:
  - Language models
  - Evaluation
  - Reproducibility
research_theme: Earlier work
home_featured: false
card_size: standard
card_index: "04"
---

## Research question

When does a language model lose track of a therapeutic conversation, and how does fine-tuning change its responses?

## Approach and contribution

I built QLoRA training and inference pipelines for Llama 3.1 8B Instruct on AWS SageMaker. I compared the original and fine-tuned models on 1,753 held-out Therabot examples to identify when responses lost track of the conversation.

I conducted this work as an undergraduate researcher in Dartmouth’s AIM HIGH Lab from February to August 2025. Professor Nicholas C. Jacobson advised the project, and Michael V. Heinz supervised my work.

## Research lesson

Comparing individual responses helped me see which details of a conversation the model lost. An average similarity score alone could miss those errors.

[Back to Research]({{ '/research/' | relative_url }})
