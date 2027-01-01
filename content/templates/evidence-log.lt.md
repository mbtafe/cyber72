---
id: evidence-log
title: Įrodymų žurnalas (perdavimo grandinė)
last_reviewed: 2027-01-01
sources:
  - https://policija.lrv.lt/lt/dazniausiai-uzduodami-klausimai-1/prasymai-ir-pranesimai-policijai/
---

## Kada pildyti

Kaskart, kai paimate, nukopijuojate ar kam nors perduodate įrodymą; niekam savaime nesiunčiamas, bet gali praversti pranešant [policijai](https://policija.lrv.lt/lt/dazniausiai-uzduodami-klausimai-1/prasymai-ir-pranesimai-policijai/) ar draudikui.

## Žurnalas

Incidentas: {{incident_id}} – {{company_name}}

Surinkti įrodymai

| Įrodymo Nr. | Kas tai | Iš kur (įrenginys, sistema) | Serijos Nr. ar ID | Paimta (data, laikas) | Kas paėmė | Kaip paimta (įrankis) | SHA-256 | Kur laikoma |
|---|---|---|---|---|---|---|---|---|
| {{evidence_id}} | {{evidence_description}} | {{system_name}} | {{serial_number}} | {{collected_at}} | {{collected_by}} | {{collection_method}} | {{sha256_hash}} | {{storage_location}} |

Perdavimai

| Įrodymo Nr. | Data, laikas | Perdavė | Priėmė | Kodėl | Parašai |
|---|---|---|---|---|---|
| {{evidence_id}} | {{transfer_time}} | {{handed_from}} | {{handed_to}} | {{transfer_purpose}} | {{signatures}} |

## Kaip pildyti

- Originalų nekeiskite: dirbkite su kopija.
- Failo kontrolinės sumos (SHA-256) skaičiavimas:

Windows (PowerShell)

```
Get-FileHash -Algorithm SHA256 <failas>
```

Linux

```
sha256sum <failas>
```

macOS

```
shasum -a 256 <failas>
```

- Laikmenas sunumeruokite ir pažymėkite tuo pačiu numeriu.
- Laikykite užrakintai arba ribotos prieigos vietoje, ne paveiktoje sistemoje.
- Kiekvienas perdavimas – nauja eilutė, net jei perduodate kolegai.
