---
title: "Molmo 3: Small Open Model Beats Big APIs on Depth"
description: "Ai2's open Molmo 3 estimates distances in photos better than larger closed models. Here is what it does and how to test it on your own pictures."
date: 2026-12-13T16:30:37Z
permalink: "molmo-3-open-model-depth-estimation"
summary: ["Molmo 3's 4B version estimated single-point distances close to the true value 83% of the time, versus 62% for Gemini 4 Argon.", "Ai2 released the code, weights and training data, and the weights are on Hugging Face.", "For a narrow job like measuring a desk's distance from a wall, a small model you control can be enough."]
tags: ["Open Models", "Computer Vision", "Depth Estimation", "AI Tools", "Robotics"]
image: ../images/molmo-3-open-model-depth-estimation.jpg
imageAlt: "A room with a desk and a wall, where a vision model estimates the distances between objects from a photo"
source: {"url": "https://the-decoder.com/molmo-3-brings-open-source-3d-spatial-understanding-to-compact-vision-models/", "name": "The Decoder"}
telegram: "https://t.me/tech_pulse_fa/39"
---

The Allen Institute for AI (Ai2) has released Molmo 3, an open vision model. It comes in 4-billion- and 8-billion-parameter versions, and the code, model weights and training data are all free to use. The key result: the 4B version estimates distances more accurately than commercial systems like Gemini 4 Argon.

## What Molmo 3 Can Actually Do 🔍

Most vision models can tell you what's in a photo. Ask them how far away something is, or which way a surface faces, and they often get it wrong. Molmo 3 is built to close that gap.

It estimates distances in meters and works out which way each surface faces. Give it two photos of the same scene from different angles, and it can match a point across both. It even tells you when that point is hidden in one of them. On request, it can mark an object with a point, trace its outline, or draw a 3D box around it.

## The Numbers: 83% vs. 62% 📈

According to Ai2's technical report, Molmo 3 gets single-point distance estimates close to the true value 83% of the time. Gemini 4 Argon scores 62% on the same test.

Its biggest lead shows up when it has to match a point across several views and estimate its distance. GPT-6 Astra trails by a wide margin on that task.

The picture is mixed, though. Gemini 4 Argon still beats Molmo 3 at cutting objects out of images. On Ai2's own test of surface direction, the specialized model Metric3D v2 edges it out narrowly. On the established NYUv2 benchmark, specialized models still lead. The 4B version does beat the much larger Qwen3.8-27B on spatial questions. It is slightly weaker than its predecessor, Molmo 2, on long videos.

## Step-by-Step Instructions on Your Photo ⚙️

A feature called DoPoints shows how to use a device right on a photo. Give it a picture of a water distiller and ask how to run it. Molmo 3 walks through each step and marks the relevant part, like the handle or the start button. An arrow or icon shows whether to hold, slide, press or pull.

For training, language models drafted the steps. Then 552 people marked the matching locations and movements in the images.

## Why Robot Builders Should Care 🧠

Ai2 also tested Molmo 3 as the base for a robot controller. On simple simulated tasks, it performs about as well as Qwen models of the same size. On harder tasks that need more spatial understanding, robots using it succeed far more often.

In tests on a physical robot arm, a version of Ai2's MolmoBot built on Molmo 3 picked up and placed objects more reliably than the original.

## A Quick Test You Can Run Today ✅

If your computer can handle it, download the 4B version from Hugging Face. If not, you can try the 8B version in the Ai2 Playground without any setup.

Take a photo of your desk or room and ask how far the desk is from the wall, or the monitor from the desk edge. Then measure it with a tape and compare. One test proves little, but it tells you fast whether this model fits your work.

The takeaway is simple: for one specific job, a small open model can beat the big closed ones.
