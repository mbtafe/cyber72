---
id: nksc-final-report
title: Final report to NKSC
last_reviewed: 2027-01-01
sources:
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://incidentai.nksc.lt/
  - https://www.nksc.lt/kontaktai.html
  - https://www.nksc.lt/nivs-duk.html
  - https://www.nksc.lt/pranesti-incidenta.html
---

**Official channel:** [incidentai.nksc.lt](https://incidentai.nksc.lt/). The normal way is automatic, through the API; if the incident prevents that, fill in the form in the system or [on the NKSC website](https://www.nksc.lt/pranesti-incidenta.html), e-mail cert@nksc.lt or call 1843 ([Plan, point 11](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC FAQ](https://www.nksc.lt/nivs-duk.html), [contacts](https://www.nksc.lt/kontaktai.html)).

> UNVERIFIED: we have not seen the form fields of incidentai.nksc.lt. This text is for preparing, or for sending by e-mail when you cannot use the system.

## When and to whom

Registered entity: to NKSC within 1 month of the early warning ([Art. 18(4)](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)); for a minor incident, within 1 month of the notification being registered, and only if the notification did not already contain all of this ([Plan, point 13](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

## Text

Subject: {{report_type}} – {{company_name}}, {{nksc_reference}}

- Company: {{company_name}}, code {{company_code}}
- Contact person: {{contact_name}}, phone {{contact_phone}}, e-mail {{contact_email}}
- Incident number: {{nksc_reference}}

1. Detailed description of the incident: {{incident_description}}
2. Severity: {{severity}}
3. Impact: {{impact_summary}}
4. Type of threat or root cause: {{root_cause_category}}
5. Mitigation measures applied and ongoing: {{mitigation_measures}}
6. Cross-border impact: {{cross_border_impact}}
7. What we did so it does not happen again: {{prevention_measures}}
8. Contained: {{contained_at}}

## How to fill in

- `{{report_type}}`: “Final report”. If the incident is still going on, “Progress report”; submit the final report within one month of containing it.
- `{{root_cause_category}}`: pick **one** from [point 18 of the Plan](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr): abusive content or spam; malicious software (APT, ransomware or wiper, systems controlled by intruders, malware distribution); information gathering (reconnaissance, social engineering, phishing); intrusion attempt; intrusion; availability (DoS, DDoS, outage); supply chain attack; information content security; fraud; other.
- `{{prevention_measures}}`: the [NKSC FAQ](https://www.nksc.lt/nivs-duk.html) asks for this.
- `{{cross_border_impact}}`: if there was none, write “none”.
- Do not include passwords or other secrets.
