---
id: legal-nksc
title: Reporting to NKSC (Law on Cybersecurity and NIS2)
last_reviewed: 2027-01-01
sources:
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2555
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2690
  - https://www.nksc.lt/kontaktai.html
  - https://www.nksc.lt/nivs-duk.html
  - https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf
---

NKSC is Lithuania’s National Cyber Security Centre. Only companies on its register of cybersecurity entities must report to it. Everyone else may report voluntarily. There is an exception for financial entities under DORA: see “Deadlines”.

## First steps

- [ ] Check whether you are on the register: look for a registration notice from NKSC. Cannot find one? Write to registras@nksc.lt. {#legal-nksc-01}
- [ ] Decide whether the incident is significant (criteria below). In doubt, treat it as significant. {#legal-nksc-02}
- [ ] Within 24 hours, submit the early warning. {#legal-nksc-03}
- [ ] Within 72 hours of becoming aware, submit the notification with a first assessment. {#legal-nksc-04}
- [ ] Within one month of the early warning, submit the final report. {#legal-nksc-05}

## Is it mandatory for you

The duties start **only on the day you are registered** in the system run by NKSC ([Art. 11(2), in Lithuanian](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)).

Companies usually get on the register if they work in a sector listed in Annex 1 or 2 of the law and are larger than a small enterprise: 50 or more staff, or above both financial limits ([Art. 11(3)–(4)](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)). Examples are energy, transport, health, water, cloud and IT services, food and some manufacturing. In Annex 2 sectors, that activity must also bring in more than 50% of annual income (Art. 11(4)(1)).

Size does not matter if you provide hosting, domain registration or public telecom services.

## Is the incident significant

One of these three is enough ([National plan, point 9, in Lithuanian](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)):

1. **Services are or may be severely disrupted**, and at least one of these is true:
   - a system is down for 2 hours or more;
   - 1,000 or 25% of customers or workstations are affected (whichever is lower);
   - the data of that many customers is affected;
   - trade secrets are lost or disclosed;
   - the service is disrupted across Lithuania or in another EU or NATO country;
   - you can no longer meet the legal requirements for your activity;
   - the same thing happened more than once in 6 months and losses reach the limit in point 2.
2. **Losses** reach or may reach EUR 500,000 or 5% of last year’s turnover (whichever is lower).
3. **Other people or companies** suffered or may suffer considerable damage: material damage from 400 basic social benefits, non-material damage from EUR 10,000, or harm to at least one person’s health.

**IT, cloud, data centre, DNS, online marketplace and trust service providers** have different, often stricter limits. For example, for an IT management company an incident is already significant when data related to the service is compromised by suspected malicious action ([Regulation (EU) 2024/2690, Art. 3–14](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2690)).

## Deadlines

**Significant incident** ([Art. 18(4)](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)):

| Document | Deadline | Counted from |
|---|---|---|
| Early warning | 24 hours | Becoming aware of the significant incident |
| Notification | 72 hours | The same moment of becoming aware |
| Intermediate report | Set by NKSC | Only if NKSC asks |
| Final report | 1 month | Submitting the early warning |

**Financial entities under DORA:** if the incident is major under DORA, the deadlines in this table do not apply. Report to the Bank of Lithuania by the [DORA deadlines](legal-dora) instead; the first notification may be due within 4 hours ([Art. 1(3)–(5) of the law](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr), [list in Resolution No 818](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)). Providing IT services to a financial entity does not by itself give you this exception.

> UNVERIFIED: whether a financial entity on the register must report to NKSC when the incident is not major under DORA. The list does not include an exception for minor incidents. Ask NKSC (1843) or the Bank of Lithuania and, until they answer, follow the deadlines on this page.

If the incident is still going on after a month, submit a progress report, and the final report within one month of containing it. While it continues, update the information from the 72-hour notification every month ([Plan, point 15](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

**Minor incident** ([Plan, point 13](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)): notification within 72 hours of becoming aware, final report within one month of the notification being registered. No report is needed if the notification already contained everything.

**Near miss** (for example, antivirus stopped a file and there was no harm): reporting is not mandatory ([NKSC FAQ, in Lithuanian](https://www.nksc.lt/nivs-duk.html)).

### When are you considered aware

When, after a first assessment, you are reasonably certain that a significant incident has happened ([Regulation (EU) 2024/2690](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R2690), recital on notification; it applies to the digital service providers it lists). Do not delay that assessment. The safest approach is to count from your first serious suspicion.

### How Lithuania differs from the EU directive

- In Lithuania the month for the final report runs from the **early warning**. In [Art. 23 of NIS2](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022L2555) it runs from the 72-hour notification. Follow the earlier, Lithuanian deadline.
- In Lithuania **minor** incidents must be reported too.
- For trust service providers the directive sets 24 hours for the notification; the Lithuanian law has no such exception. Follow the 24 hours.

## How to report

- **Registered entities:** through the [National incident management system](https://incidentai.nksc.lt/). NKSC says reports must be sent automatically through the API; you have 12 months from registration to adapt your systems ([Resolution No 818, point 3](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC FAQ](https://www.nksc.lt/nivs-duk.html)). If the incident prevents that, fill in the form in the system or on the NKSC website, e-mail cert@nksc.lt or call 1843 ([Plan, points 10–11](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [contacts](https://www.nksc.lt/kontaktai.html)).
- **Everyone else:** the [form for individuals and businesses](https://www.nksc.lt/pranesti-incidenta.html). Only two fields are required: e-mail and a description of the incident.

If your mail is encrypted or taken over, write from another address or call.

> UNVERIFIED: we found no clear instruction on how to report before your API is connected. Do not wait: the deadline still applies, so fill in the form in the system or write to cert@nksc.lt.

> UNVERIFIED: we could not open incidentai.nksc.lt from our network, so we have not seen its form fields. The link is published on nksc.lt.

> UNVERIFIED: an NKSC document says a duty officer can be reached 24/7 in important cases, but it dates from 2019 ([RFC 2350](https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf)).

## What about CERT-LT

No separate report is needed. CERT-LT has been part of NKSC since 1 January 2018 ([RFC 2350](https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf)). The old address cert.lt does not work. Education and research institutions on the LITNET network have their own team, [LITNET CERT](https://cert.litnet.lt/kontaktai/).

## Informing your customers

NIS2 says that, where appropriate, the recipients of your services must also be told about a significant incident without undue delay (Art. 23(1)).

> UNVERIFIED: we did not find a separate duty like this in Art. 18 of the Lithuanian law. Telling customers is still sensible if the incident affects them, and your contracts may require it.

---
This is general information, not legal advice.
