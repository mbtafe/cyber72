---
id: customer-partner-notice
title: Notice to customers and partners
last_reviewed: 2027-01-01
sources:
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2555
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554
---

## When and to whom

To a client whose data you process: without undue delay ([GDPR Art. 33(2)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679)); to other customers and partners: when the incident affects them.

> UNVERIFIED: the NIS2 Directive ([Art. 23(1)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2555)) says recipients of services are told about a significant incident where appropriate, but we found no separate duty of this kind in Art. 18 of the Lithuanian law.

## Text

Subject: Information about a security incident – {{company_name}}

Hello {{recipient_name}},

we are informing you that there has been a security incident at our company that may affect you.

- We became aware of it: {{aware_at}}
- What happened: {{breach_nature}}
- Services affected: {{services_affected}}
- Categories and approximate number of people affected: {{data_subject_categories}}, {{data_subject_count}}
- Categories and approximate number of data records affected: {{data_categories}}, {{record_count}}
- Likely consequences: {{likely_consequences}}
- What we have done: {{measures_taken}}
- What we will do: {{measures_planned}}
- What we suggest you do: {{recommended_actions}}
- We will send the next update: {{next_update_at}}

Contact person: {{dpo_name}}, phone {{dpo_phone}}, e-mail {{dpo_email}}

{{signatory_name}}, {{signatory_position}}
{{company_name}}

## How to fill in

- If you process data on the client’s behalf (accounting, IT support, hosting), give everything about the data: the client notifies VDAI and needs this information.
- Check the contract: it may set a deadline in hours.
- If no personal data is affected, delete the two lines about people and data records.
- If you do not know, write “being established” and say when you will update.
- Leave out details that would help an attacker (vulnerabilities, system addresses) and do not blame anyone for something not proven.
- Financial entity under [DORA](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554): if clients’ financial interests are affected, inform them without undue delay.
- If your e-mail is taken over, use another channel.
