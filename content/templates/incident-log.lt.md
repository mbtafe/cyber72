---
id: incident-log
title: Incidento žurnalas
last_reviewed: 2027-01-01
sources:
  - https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32016R0679
  - https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf
---

## Kada pildyti

Nuo pirmos minutės; niekam nesiunčiamas, laikomas įmonėje. Asmens duomenų pažeidimą privalote užrašyti net tada, kai VDAI nepranešate: faktus, poveikį ir ko ėmėtės ([BDAR 33 str. 5 d.](https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32016R0679)). VDAI gali paprašyti šių įrašų ([EDAV gairės 9/2022, 121–123 p., anglų k.](https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf)).

## Žurnalas

Incidentas: {{incident_id}} – {{company_name}}
Žurnalą pildo: {{log_keeper}}

Svarbiausi laikai

| Kas | Data ir laikas |
|---|---|
| Galėjo įvykti | {{breach_at}} |
| Pastebėjome | {{detected_at}} |
| Sužinojome (įsitikinome, kad tai incidentas) | {{aware_at}} |
| Suvaldėme | {{contained_at}} |

Įvykiai ir veiksmai

| Nr. | Data, laikas | Kas pastebėta ar įvyko | Sistema | Ką padarėme | Kas darė | Įrodymo Nr. |
|---|---|---|---|---|---|---|
| {{entry_no}} | {{entry_time}} | {{event_description}} | {{system_name}} | {{action_taken}} | {{owner}} | {{evidence_id}} |

Asmens duomenų pažeidimas

| Kas nutiko | Priežastis | Kokie ir kiek žmonių duomenys | Poveikis, pasekmės | Ko ėmėmės | Ar pranešta VDAI, jei ne – kodėl |
|---|---|---|---|---|---|
| {{breach_nature}} | {{root_cause_detail}} | {{data_categories}}; {{data_subject_count}} | {{likely_consequences}} | {{measures_taken}} | {{vdai_decision}} |

## Kaip pildyti

- Vienas įvykis – viena eilutė. Rašykite iškart, ne iš atminties.
- Nurodykite laiko juostą (pvz., Lietuvos laikas) ir jos nekeiskite.
- Rašykite faktus. Spėjimą pažymėkite „įtariama“.
- Klaidos netrinkite – perbraukite arba pridėkite patikslinimą.
- Slaptažodžių ir raktų nerašykite.
- Laikykite atskirai nuo paveiktos sistemos (popieriuje ar švariame įrenginyje).
