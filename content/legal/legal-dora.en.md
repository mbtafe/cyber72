---
id: legal-dora
title: Financial entities – DORA and the Bank of Lithuania
last_reviewed: 2027-01-01
sources:
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R0301
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R0302
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1772
  - https://www.lb.lt/lt/skaitmenines-veiklos-atsparumo-finansu-sektoriuje-reglamentas-dora
  - https://www.lb.lt/lt/naujienos/lietuvos-bankas-ir-nksc-stiprina-bendradarbiavima-naudos-automatizuota-incidentu-valdymo-platforma
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://www.lb.lt/lt/ataskaitu-teikimo-kalendorius?ff=1&frd_type%5B%5D=7
  - https://www.lb.lt/lt/regata
---

This page is only for financial entities: banks, payment and e-money institutions, investment firms, crypto-asset service providers, insurers, crowdfunding platforms and the others listed in [DORA Art. 2](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32022R2554). DORA does not apply to insurance intermediaries that are micro, small or medium-sized.

## First steps

- [ ] Write down when you became aware of the incident. {#legal-dora-01}
- [ ] Decide as soon as you can whether the incident is major under DORA, and write down the time of that decision. {#legal-dora-02}
- [ ] Within 4 hours of that decision, submit the initial notification through REGATA. {#legal-dora-03}
- [ ] Within 72 hours of the initial notification, submit the intermediate report. {#legal-dora-04}
- [ ] If clients’ financial interests are affected, inform those clients without undue delay. {#legal-dora-05}

## Deadlines

Each deadline counts from a different moment ([Regulation (EU) 2025/301, Art. 5](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R0301)):

| Document | Deadline | Counted from |
|---|---|---|
| Initial notification | 4 hours, and at most 24 hours | 4 hours from classifying the incident as major. 24 hours from becoming aware |
| Intermediate report | 72 hours | Submitting the initial notification |
| Final report | 1 month | The intermediate report, or its latest update |

- **Classified it as major after the first 24 hours?** Submit the initial notification within 4 hours of classifying it.
- **Cannot make it?** Before the deadline ends, tell the Bank of Lithuania that you will be late and why.
- **Deadline on a non-working day?** You may submit by noon on the next working day. For the initial notification and intermediate report this does not apply to banks, central counterparties, trading venues, essential or important entities, and entities the Bank of Lithuania has notified (Art. 5(5)–(6)).

The Bank of Lithuania’s [reporting calendar (Lithuanian)](https://www.lb.lt/lt/ataskaitu-teikimo-kalendorius?ff=1&frd_type%5B%5D=7) says “4 hours after the incident is identified”. To be safe, do not put off the classification.

## Is the incident major

It must affect critical services and meet set thresholds: number of clients, duration, losses, data loss, reputation, geography. A break-in that may lead to data loss can be major without any other sign ([Regulation (EU) 2024/1772, Art. 8 and 9](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1772)).

## How to report

Through the Bank of Lithuania’s [REGATA](https://www.lb.lt/lt/regata) system: as a JSON file or by filling in the form there ([Bank of Lithuania, in Lithuanian](https://www.lb.lt/lt/skaitmenines-veiklos-atsparumo-finansu-sektoriuje-reglamentas-dora)). The fields are set in [Regulation (EU) 2025/302](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R0302). If the system does not work, notify in another way.

## Do you also report to NKSC

- **Incident is major under DORA:** separate NKSC reports on a significant incident (24-hour, 72-hour and final) are not required under the Law on Cybersecurity, because DORA is recognised as equivalent ([Art. 1(3)–(5) of the law](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr), [list in Resolution No 818](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)). The Bank of Lithuania says it works as a one-stop shop and exchanges data with NKSC ([31 July 2025](https://www.lb.lt/lt/naujienos/lietuvos-bankas-ir-nksc-stiprina-bendradarbiavima-naudos-automatizuota-incidentu-valdymo-platforma)).
- **VDAI** must still be notified if [personal data is affected](legal-vdai).

> UNVERIFIED: if you are also a registered cybersecurity entity, the wording of the list suggests you would still report **minor** incidents to NKSC, because that case is not on the equivalence list. We found no published practice, so ask the Bank of Lithuania or NKSC.

> UNVERIFIED: whether DORA applies to credit unions in Lithuania. Check with the Bank of Lithuania.

---
This is general information, not legal advice.
