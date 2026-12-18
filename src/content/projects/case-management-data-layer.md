---
title: "From ten minutes to 80 seconds"
summary: "I led the move from Jest to Vitest at Goss Interactive. On our older platform, I had a different challenge. More than 600 API endpoints had no automated tests at all."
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

At Goss, we’re rebuilding the case management software UK councils use to handle
residents’ requests. I work on the TypeScript data layer and APIs behind cases,
tasks and attachments. We use Zod to validate requests and Knex to work with both
PostgreSQL and SQL Server.

On the new platform, a full test run took about as long as a coffee break. Ten
minutes feels particularly long when you’ve just made a small change and want
to know whether it’s safe to move on.

## Making the suite quicker to run

I took ownership of moving the suite from Jest to Vitest. Both frameworks supported
the familiar shape of our tests. The differences showed up in the details, especially
when a test needed to stand in for an imported module or control the passage of time
with a fake clock.

Once we’d adapted the mocks and timers and moved the suite across, a full run took
**about 80 seconds**. That gave us back nearly nine minutes each time we ran it.

## Starting from zero on the older platform

I was also building an interface that called endpoints on the existing product.
That put me on both sides of the API. I owned several of the endpoints and wrote
the JavaScript that used them.

The prospect of using AI to draft tests made me think we could tackle the whole
set. I led the effort to introduce automated testing across more than 600 endpoints.
The suite grew to roughly **14,000 tests**, and the work uncovered bugs that had
previously gone unnoticed.

That last part matters to me. If you give a model an implementation and ask it
to write a test, it can faithfully reproduce a bug as the expected result. The
question I care about when reading that test is what the caller should have been
able to rely on in the first place.
