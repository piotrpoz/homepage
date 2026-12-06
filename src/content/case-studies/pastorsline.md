---
title: From 331 errors a day to zero for 30 days
client: PastorsLine (since acquired)
sector: SaaS, bulk messaging
summary: A production rescue for a cloud text-messaging platform used by churches, after assessing the codebase and rebuilding a critical module.
built: Architecture, AWS
timeline: Several engagements
region: USA
order: 3
---

## The situation

PastorsLine is a cloud platform that sends bulk text messages for churches and ministries. It was a mature product with loyal customers, and its founder knew where the weak spots were: parts of the platform could not keep up with the volume.

At peak times, hundreds of thousands of messages had to be processed at once, and the system was logging hundreds of errors a day.

## What I did

First, an assessment: I reviewed the code, documented how the platform worked and set out a plan for strengthening its key parts.

Then the fix that mattered most: message processing was moved onto a queue on AWS, so the load is spread out and the servers no longer fall over when a large send goes out.

## The result

Errors dropped from 331 in a single day to none in the following 30 days.

> "Pay qualified and experienced developers their correct rate and you will get the best solution in a shorter time and ensure it will work and work well. He is worth it." — Jason Alexis, Founder, PastorsLine
