---
id: post-incident-review
title: Incidento peržiūra po visko
last_reviewed: 2027-01-01
sources:
  - https://www.nksc.lt/nivs-duk.html
---

## Kada ir kam

Kai incidentas suvaldytas ir sistemos atkurtos; vadovui ir reagavusiai komandai, niekam kitam nesiunčiama.

## Tekstas

Incidento peržiūra: {{incident_id}} – {{company_name}}
Data: {{report_date}}; dalyvavo: {{participants}}

1. Santrauka: {{incident_summary}}
2. Pagrindiniai laikai: įvyko {{breach_at}}; pastebėta {{detected_at}}; suvaldyta {{contained_at}}; atkurta {{recovered_at}}
3. Pagrindinė priežastis: {{root_cause_category}}; {{root_cause_detail}}
4. Poveikis: {{impact_summary}}; nuostoliai {{financial_loss_eur}} Eur
5. Kas suveikė: {{what_went_well}}
6. Kas nesuveikė: {{what_went_wrong}}
7. Kam pranešėme ir ar spėjome: {{other_reports}}

Veiksmai, kad nepasikartotų

| Veiksmas | Atsakingas | Iki kada | Būsena |
|---|---|---|---|
| {{prevention_measures}} | {{owner}} | {{due_at}} | {{status}} |

## Kaip pildyti

- Ieškokite, kas sistemoje leido tam įvykti, o ne ką apkaltinti.
- Vienas veiksmas – viena eilutė, su vardu ir terminu.
- Registruoti subjektai: priežastį ir prevencijos priemones perkelkite į galutinę ataskaitą NKSC ([NKSC DUK](https://www.nksc.lt/nivs-duk.html)).
- Po mėnesio patikrinkite, ar veiksmai atlikti.
