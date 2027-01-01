---
id: nksc-notification
title: Pranešimas NKSC apie kibernetinį incidentą (72 val.)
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

**Oficialus kanalas:** registruoti kibernetinio saugumo subjektai teikia per [incidentai.nksc.lt](https://incidentai.nksc.lt/). Įprastas būdas – automatiškai per API; jei dėl incidento negalite, pildykite formą sistemoje arba [NKSC svetainėje](https://www.nksc.lt/pranesti-incidenta.html), rašykite cert@nksc.lt arba skambinkite 1843 ([Plano 11 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC DUK](https://www.nksc.lt/nivs-duk.html), [kontaktai](https://www.nksc.lt/kontaktai.html)). Neregistruoti gali pranešti savanoriškai per [viešą formą](https://www.nksc.lt/pranesti-incidenta.html).

> NEPATIKRINTA: incidentai.nksc.lt formos laukų nematėme. Šis tekstas skirtas pasiruošti arba siųsti el. paštu, kai sistema negalite pasinaudoti.

## Kada ir kam

Registruotas subjektas: NKSC per 72 valandas nuo sužinojimo, ir apie didelį ([18 str. 4 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)), ir apie nedidelį incidentą ([Nacionalinio plano 13 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

## Tekstas

Tema: Pranešimas apie kibernetinį incidentą – {{company_name}}, {{nksc_reference}}

Įmonė ir kontaktai
- Įmonė: {{company_name}}, kodas {{company_code}}
- Kontaktinis asmuo: {{contact_name}}, tel. {{contact_phone}}, el. paštas {{contact_email}}
- Sužinojome: {{aware_at}}
- Ankstyvojo perspėjimo numeris: {{nksc_reference}}

Atnaujinta ankstyvojo perspėjimo informacija
- Ar įtariami neteisėti ar piktavališki veiksmai: {{suspected_malicious}}
- Ar galimas tarpvalstybinis poveikis: {{cross_border_impact}}

Pradinis vertinimas
- Kas įvyko: {{incident_summary}}
- Incidento reikšmė: {{significance}}; kriterijus: {{significance_criterion}}
- Sunkumas: {{severity}}
- Poveikis: {{impact_summary}}
- Sutrikusios paslaugos: {{services_affected}}
- Sutrikimo apimtis: {{disruption_extent}}
- Finansinių nuostolių dydis (Eur): {{financial_loss_eur}}
- Ar paveikti kiti asmenys, kas: {{others_affected}}
- Kitų asmenų patirtos žalos dydis: {{others_damage}}
- Neteisėtų veiksmų įrodymai (įsilaužimo požymiai): {{indicators_of_compromise}}
- Ar incidentas suvaldytas: {{contained_status}}
- Incidento vieta: {{incident_location}}
- Tikslus nustatymo laikas: {{detected_at}}

## Kaip pildyti

- Užpildykite visas eilutes. Nežinote – rašykite „dar nežinome“, neįrašykite spėjimų.
- `{{significance}}`: „didelis“ arba „nedidelis“. `{{significance_criterion}}`: kuris [Plano 9 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr) kriterijus, arba „netaikoma“.
- `{{indicators_of_compromise}}`: įtartini IP adresai, domenai, failų kontrolinės sumos (hash), paskyros. Jei nėra – „nerasta“.
- `{{disruption_extent}}`: kiek valandų, kiek klientų ar darbo vietų.
- Finansų įstaiga, kuriai taikoma DORA: apie incidentą, didelį pagal DORA, praneškite Lietuvos bankui per [REGATA](https://www.lb.lt/lt/regata); šis pranešimas tada netaikomas.
- Slaptažodžių ir kitų slaptų duomenų nerašykite.
- Asmens duomenys paveikti? VDAI praneškite atskirai.
