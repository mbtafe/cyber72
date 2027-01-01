---
id: incident-log
title: Incident log
last_reviewed: 2027-01-01
sources:
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
  - https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf
---

## When to use

From the first minute; it is not sent to anyone and stays in the company. You must record a personal data breach even if you do not notify VDAI: the facts, the effects and what you did ([GDPR Art. 33(5)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679)). VDAI can ask to see these records ([EDPB Guidelines 9/2022, paragraphs 121–123](https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf)).

## Log

Incident: {{incident_id}} – {{company_name}}
Log kept by: {{log_keeper}}

Key times

| What | Date and time |
|---|---|
| May have happened | {{breach_at}} |
| We noticed | {{detected_at}} |
| We became aware (sure it is an incident) | {{aware_at}} |
| Contained | {{contained_at}} |

Events and actions

| No. | Date, time | What was seen or happened | System | What we did | Who did it | Evidence No. |
|---|---|---|---|---|---|---|
| {{entry_no}} | {{entry_time}} | {{event_description}} | {{system_name}} | {{action_taken}} | {{owner}} | {{evidence_id}} |

Personal data breach

| What happened | Cause | Which data, how many people | Effects | What we did | VDAI notified; if not, why |
|---|---|---|---|---|---|
| {{breach_nature}} | {{root_cause_detail}} | {{data_categories}}; {{data_subject_count}} | {{likely_consequences}} | {{measures_taken}} | {{vdai_decision}} |

## How to fill in

- One event, one line. Write it at once, not from memory.
- State the time zone (for example, Lithuanian time) and keep to it.
- Write facts. Mark a guess as “suspected”.
- Do not delete mistakes; cross them out or add a correction.
- Do not write passwords or keys.
- Keep it apart from the affected system (on paper or a clean device).
