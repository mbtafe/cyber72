---
id: nksc-notification
title: Incident notification to NKSC (72 h)
last_reviewed: 2027-01-01
sources:
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://incidentai.nksc.lt/
  - https://www.nksc.lt/kontaktai.html
  - https://www.nksc.lt/nivs-duk.html
  - https://www.nksc.lt/pranesti-incidenta.html
  - https://www.lb.lt/lt/regata
---

**Official channel:** registered cybersecurity entities submit through [incidentai.nksc.lt](https://incidentai.nksc.lt/). The normal way is automatic, through the API; if the incident prevents that, fill in the form in the system or [on the NKSC website](https://www.nksc.lt/pranesti-incidenta.html), e-mail cert@nksc.lt or call 1843 ([Plan, point 11](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC FAQ](https://www.nksc.lt/nivs-duk.html), [contacts](https://www.nksc.lt/kontaktai.html)). Others may report voluntarily through the [public form](https://www.nksc.lt/pranesti-incidenta.html).

> UNVERIFIED: we have not seen the form fields of incidentai.nksc.lt. This text is for preparing, or for sending by e-mail when you cannot use the system.

## When and to whom

Registered entity: to NKSC within 72 hours of becoming aware, for a significant incident ([Art. 18(4)](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)) and for a minor one ([National plan, point 13](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

## Text

Subject: Notification of a cyber incident – {{company_name}}, {{nksc_reference}}

Company and contacts
- Company: {{company_name}}, code {{company_code}}
- Contact person: {{contact_name}}, phone {{contact_phone}}, e-mail {{contact_email}}
- We became aware: {{aware_at}}
- Early warning number: {{nksc_reference}}

Updated early-warning information
- Suspected unlawful or malicious act: {{suspected_malicious}}
- Possible cross-border impact: {{cross_border_impact}}

Initial assessment
- What happened: {{incident_summary}}
- Significance: {{significance}}; criterion: {{significance_criterion}}
- Severity: {{severity}}
- Impact: {{impact_summary}}
- Services disrupted: {{services_affected}}
- Extent of disruption: {{disruption_extent}}
- Amount of financial loss (EUR): {{financial_loss_eur}}
- Other persons affected, and who: {{others_affected}}
- Amount of damage to others: {{others_damage}}
- Evidence of unlawful acts (indicators of compromise): {{indicators_of_compromise}}
- Whether the incident is contained: {{contained_status}}
- Place of the incident: {{incident_location}}
- Exact time detected: {{detected_at}}

## How to fill in

- Fill in every line. If you do not know, write “not known yet”; do not guess.
- `{{significance}}`: “significant” or “minor”. `{{significance_criterion}}`: which criterion of [point 9 of the Plan](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), or “not applicable”.
- `{{indicators_of_compromise}}`: suspicious IP addresses, domains, file hashes, accounts. If none, write “none found”.
- `{{disruption_extent}}`: how many hours, how many customers or workstations.
- Financial entity under DORA: report an incident that is major under DORA to the Bank of Lithuania through [REGATA](https://www.lb.lt/lt/regata); this notification then does not apply.
- Do not include passwords or other secrets.
- Personal data affected? Notify VDAI separately.
