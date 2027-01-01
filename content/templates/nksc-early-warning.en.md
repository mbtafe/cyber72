---
id: nksc-early-warning
title: Early warning to NKSC (24 h)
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

Registered entity, significant incident: to NKSC (Lithuania’s National Cyber Security Centre) within 24 hours of becoming aware ([Law on Cybersecurity, Art. 18(4)](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)).

## Text

Subject: Early warning of a cyber incident – {{company_name}}

1. Company: {{company_name}}, code {{company_code}}
2. Contact person: {{contact_name}}, phone {{contact_phone}}, e-mail {{contact_email}}
3. We became aware: {{aware_at}}
4. What happened: {{incident_summary}}
5. Suspected unlawful or malicious act: {{suspected_malicious}}
6. Possible cross-border impact: {{cross_border_impact}}

## How to fill in

- Nothing more is needed. Do not wait until you know everything.
- `{{suspected_malicious}}` and `{{cross_border_impact}}`: “yes”, “no” or “not known yet”.
- `{{incident_summary}}`: 1–3 sentences. For example: “Files on a server are encrypted and a ransom note was found.”
- Give a phone and e-mail that are outside the affected system.
- Financial entity under DORA: report an incident that is major under DORA to the Bank of Lithuania through [REGATA](https://www.lb.lt/lt/regata); this 24-hour warning then does not apply.
- Keep the text you sent and write down the time: the month for the final report runs from it.
