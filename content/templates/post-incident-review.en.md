---
id: post-incident-review
title: Post-incident review
last_reviewed: 2027-01-01
sources:
  - https://www.nksc.lt/nivs-duk.html
---

## When and to whom

Once the incident is contained and systems are restored; for management and the team that responded, not sent to anyone else.

## Text

Post-incident review: {{incident_id}} – {{company_name}}
Date: {{report_date}}; participants: {{participants}}

1. Summary: {{incident_summary}}
2. Key times: happened {{breach_at}}; noticed {{detected_at}}; contained {{contained_at}}; restored {{recovered_at}}
3. Root cause: {{root_cause_category}}; {{root_cause_detail}}
4. Impact: {{impact_summary}}; loss {{financial_loss_eur}} EUR
5. What worked: {{what_went_well}}
6. What did not: {{what_went_wrong}}
7. Who we notified and whether we were on time: {{other_reports}}

Actions so it does not happen again

| Action | Owner | Due | Status |
|---|---|---|---|
| {{prevention_measures}} | {{owner}} | {{due_at}} | {{status}} |

## How to fill in

- Look for what in the system allowed it to happen, not for someone to blame.
- One action, one line, with a name and a date.
- Registered entities: copy the cause and the prevention measures into the final report to NKSC ([NKSC FAQ](https://www.nksc.lt/nivs-duk.html)).
- After a month, check that the actions were done.
