---
id: evidence-log
title: Evidence log (chain of custody)
last_reviewed: 2027-01-01
sources:
  - https://policija.lrv.lt/lt/dazniausiai-uzduodami-klausimai-1/prasymai-ir-pranesimai-policijai/
---

## When to use

Every time you collect, copy or hand over a piece of evidence; it is not sent to anyone by itself, but can help when you report to the [police](https://policija.lrv.lt/lt/dazniausiai-uzduodami-klausimai-1/prasymai-ir-pranesimai-policijai/) or your insurer.

## Log

Incident: {{incident_id}} – {{company_name}}

Evidence collected

| Evidence No. | What it is | From where (device, system) | Serial No. or ID | Collected (date, time) | Collected by | How (tool) | SHA-256 | Stored where |
|---|---|---|---|---|---|---|---|---|
| {{evidence_id}} | {{evidence_description}} | {{system_name}} | {{serial_number}} | {{collected_at}} | {{collected_by}} | {{collection_method}} | {{sha256_hash}} | {{storage_location}} |

Handovers

| Evidence No. | Date, time | Handed over by | Received by | Why | Signatures |
|---|---|---|---|---|---|
| {{evidence_id}} | {{transfer_time}} | {{handed_from}} | {{handed_to}} | {{transfer_purpose}} | {{signatures}} |

## How to fill in

- Do not change originals: work on a copy.
- To calculate a file’s hash (SHA-256):

Windows (PowerShell)

```
Get-FileHash -Algorithm SHA256 <file>
```

Linux

```
sha256sum <file>
```

macOS

```
shasum -a 256 <file>
```

- Number the storage media and label them with the same number.
- Keep them locked away or with restricted access, not on the affected system.
- Every handover gets a new line, even to a colleague.
