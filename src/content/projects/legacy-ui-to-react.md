---
title: Reporting on customer calls, texts and emails
summary: I built reporting tools for teams managing customer communications and introduced React into a live JavaScript and jQuery interface, one field type at a time.
context: Engage Hub Ltd
role: Junior Developer
year: '2023'
stack: ['Java', 'JSP', 'PostgreSQL', 'React', 'JavaScript', 'jQuery']
order: 2
desktop:
  icon: folder-chat
---

## Problem

A customer might receive a text, speak to someone on the phone and get a follow-up email.
For the team managing those communications, each interaction is part of the same customer journey.

Engage Hub connected the systems businesses already used to automate those communications.
My biggest project there was improving what teams could see about the calls, texts and
emails they sent to customers.

## Approach

I built an enhanced reporting service using Java, JavaServer Pages (JSP) and PostgreSQL.
The reports gave teams a way to review activity across all three channels.

Alongside the reporting work, I developed new features and fixed bugs in the existing
interface. The pages used a mix of HTML, JavaScript and jQuery. When we needed a new
field type, I built it as a React component that could run alongside the existing fields.

## Trade-offs

I chose a field type as the unit of migration. That kept each change small enough to
make independently. A page could pick up a new React field while its other fields
continued to work as before.

The cost was maintaining both implementations. When investigating a bug, I had to
establish which code handled the field and how it interacted with the rest of the page.
I tested new features against their requirements before release.

## Result

Teams could review calls, texts and emails through the enhanced reports. On the
front end, I used the same approach for existing field types, replacing them one by
one while continuing to deliver new features.
