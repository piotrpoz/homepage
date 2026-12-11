---
title: From 331 errors a day to zero, even during 100,000-message campaigns
client: PastorsLine (since acquired)
sector: Messaging platform
summary: Each mass campaign flooded the system with twice as many delivery notifications and took the database down. I redesigned how they're processed.
built: Architecture, AWS
timeline: Several engagements
region: USA
order: 3
---

## The situation

PastorsLine is a cloud platform that sends bulk text messages for churches and ministries. It was a mature product with loyal customers.

A mass campaign could go out to around 100,000 recipients. For each message, the messaging provider sent back delivery notifications, about twice as many calls as messages, and each one was used to deduct credits from the customer's account. On top of the platform's normal load, that flood brought the database down. In effect, every large campaign attacked the platform itself: a serious flaw in the architecture.

## What I did

First, an assessment: I reviewed the code, documented how the platform worked and set out a plan for strengthening its key parts.

Then the fix that mattered most. Instead of hitting the backend all at once, the delivery notifications now go into a queue on AWS (SQS), and a small function (Lambda) feeds them to the backend at a steady pace. A campaign of any size now arrives as a manageable stream.

## The result

Errors dropped from 331 in a single day to none in the following 30 days, and large campaigns no longer take the platform down.

> "Pay qualified and experienced developers their correct rate and you will get the best solution in a shorter time and ensure it will work and work well. He is worth it." — Jason Alexis, Founder, PastorsLine
