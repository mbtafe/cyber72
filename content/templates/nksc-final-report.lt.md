---
id: nksc-final-report
title: Galutinė ataskaita NKSC
last_reviewed: 2027-01-01
sources:
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://incidentai.nksc.lt/
  - https://www.nksc.lt/kontaktai.html
  - https://www.nksc.lt/nivs-duk.html
  - https://www.nksc.lt/pranesti-incidenta.html
---

**Oficialus kanalas:** [incidentai.nksc.lt](https://incidentai.nksc.lt/). Įprastas būdas – automatiškai per API; jei dėl incidento negalite, pildykite formą sistemoje arba [NKSC svetainėje](https://www.nksc.lt/pranesti-incidenta.html), rašykite cert@nksc.lt arba skambinkite 1843 ([Plano 11 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC DUK](https://www.nksc.lt/nivs-duk.html), [kontaktai](https://www.nksc.lt/kontaktai.html)).

> NEPATIKRINTA: incidentai.nksc.lt formos laukų nematėme. Šis tekstas skirtas pasiruošti arba siųsti el. paštu, kai sistema negalite pasinaudoti.

## Kada ir kam

Registruotas subjektas: NKSC per 1 mėnesį nuo ankstyvojo perspėjimo ([18 str. 4 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)); nedidelio incidento – per mėnesį nuo pranešimo registravimo, ir tik jei pranešime nebuvo visos šios informacijos ([Plano 13 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

## Tekstas

Tema: {{report_type}} – {{company_name}}, {{nksc_reference}}

- Įmonė: {{company_name}}, kodas {{company_code}}
- Kontaktinis asmuo: {{contact_name}}, tel. {{contact_phone}}, el. paštas {{contact_email}}
- Incidento numeris: {{nksc_reference}}

1. Išsamus incidento aprašymas: {{incident_description}}
2. Sunkumas: {{severity}}
3. Poveikis: {{impact_summary}}
4. Grėsmės ar pagrindinės priežasties rūšis: {{root_cause_category}}
5. Taikytos ir įgyvendinamos poveikio mažinimo priemonės: {{mitigation_measures}}
6. Tarpvalstybinis poveikis: {{cross_border_impact}}
7. Ką padarėme, kad nepasikartotų: {{prevention_measures}}
8. Suvaldyta: {{contained_at}}

## Kaip pildyti

- `{{report_type}}`: „Galutinė ataskaita“. Jei incidentas dar tęsiasi – „Pažangos ataskaita“; galutinę pateikite per mėnesį nuo suvaldymo.
- `{{root_cause_category}}`: pasirinkite **vieną** iš [Plano 18 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr): nepageidaujami laiškai ar klaidinanti, žeidžianti informacija; kenkimo programinė įranga (APT, šifruojanti, naikinanti ar išpirkos reikalaujanti, įsibrovėlių valdomos sistemos, platinimas); informacijos rinkimas (žvalgyba, socialinė inžinerija, fišingas); mėginimas įsilaužti; įsilaužimas; paslaugų trikdymas (DoS, DDoS, neveikimas); tiekimo grandinės ataka; informacijos turinio saugumo pažeidimas; neteisėta veikla, sukčiavimas; kita.
- `{{prevention_measures}}`: to klausia [NKSC DUK](https://www.nksc.lt/nivs-duk.html).
- `{{cross_border_impact}}`: jei nebuvo – „nebuvo“.
- Slaptažodžių ir kitų slaptų duomenų nerašykite.
