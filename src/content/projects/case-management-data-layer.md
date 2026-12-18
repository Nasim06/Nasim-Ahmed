---
title: Cutting test time and bringing automated tests to a legacy platform
summary: At Goss Interactive, I led the move from Jest to Vitest on our new case management platform and used AI to help introduce automated testing across 600+ legacy endpoints.
context: Goss Interactive
role: Software Engineer
year: '2026'
stack: ['TypeScript', 'Node.js', 'Vitest', 'Jest', 'Knex', 'PostgreSQL', 'SQL Server']
outcomes:
  - value: '~87%'
    label: 'less time per full test run'
  - value: '~14,000'
    label: 'automated tests for legacy endpoints'
order: 1
desktop:
  icon: folder-gov
---

## Problem

At Goss Interactive, we’re rebuilding the software UK councils use to manage residents’ requests.
Councils still rely on the existing product, so we need to keep making changes to both versions.

Each version had a different testing problem. On the new platform, running the full suite
took about ten minutes. On the existing product, more than 600 endpoints had no automated tests.

## Approach

On the new platform, I work on the TypeScript data layer and APIs for cases, tasks and
attachments. I use Knex to work across PostgreSQL and SQL Server, and Zod to validate
requests. As the test suite grew, I took ownership of migrating it from Jest to Vitest.

On the existing product, I own several endpoints and built an interface that calls them
using AJAX. The opportunity to use AI to draft tests was what prompted me to tackle
automated testing across the wider set of endpoints. I led that effort.

## Trade-offs

For the new platform, switching frameworks meant adapting existing tests, including how
they mocked dependencies and controlled timers. That was a one-off cost we could weigh
against the time saved on every full run.

For the legacy product, the harder question was what each test should expect. An AI tool
can draft a test that accurately describes existing behaviour even when that behaviour
is a bug. That’s a limitation of using the implementation itself as the specification.

## Result

The new platform’s full suite went from **about 10 minutes to 80 seconds**. That saves
roughly 8 minutes and 40 seconds each time a developer runs the whole suite.

The separate legacy suite grew to **around 14,000 automated tests across more than 600
endpoints**. The work also brought previously unnoticed bugs to light.
