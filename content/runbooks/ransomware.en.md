---
id: ransomware
title: Ransomware
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks
  - https://www.nomoreransom.org/en/ransomware-qa.html
  - https://www.nomoreransom.org/crypto-sheriff.php?lang=en
  - https://www.nomoreransom.org/en/decryption-tools.html
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0796
  - https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32019R0796
  - https://man7.org/linux/man-pages/man1/find.1.html
  - https://man7.org/linux/man-pages/man1/sha256sum.1.html
  - https://perldoc.perl.org/shasum
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/vssadmin-list-shadows
---

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Files are encrypted or you see a ransom demand. Do not pay, delete or reinstall anything yet. Work through the list from the top.

## First minutes

- [ ] Disconnect affected computers and servers from the network (cable, Wi-Fi). How: see [isolate](isolate). {#ransomware-01}
- [ ] If you can disconnect a machine, do not switch it off. Powering off erases evidence held in memory. Switch off only if you cannot disconnect it ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#ransomware-02}
- [ ] Disconnect backup drives and pause backup and sync jobs. Do not connect a backup to an infected computer. {#ransomware-03}
- [ ] Talk by phone or in person, not over company email or chat: the attacker may be reading it. {#ransomware-04}
- [ ] Write down when you noticed and what you saw. Use the [incident log](incident-log). {#ransomware-05}
- [ ] Cyber insurance? Call the insurer before you hire specialists or reply to the attacker ([insurer and bank](legal-insurer-bank)). {#ransomware-06}

## Identify what hit you

- [ ] Photograph the ransom note. Copy the note and a few small encrypted files without sensitive data to a new USB stick used only for this. {#ransomware-07}
- [ ] From a clean computer, check [No More Ransom Crypto Sheriff](https://www.nomoreransom.org/crypto-sheriff.php?lang=en) for a free decryption tool. {#ransomware-08}
- [ ] No tool yet? Keep the encrypted files and the note: [No More Ransom](https://www.nomoreransom.org/en/ransomware-qa.html) adds new keys over time. {#ransomware-09}
- [ ] Before using a decryption tool, remove the malware or it will encrypt again ([No More Ransom](https://www.nomoreransom.org/en/decryption-tools.html)). Work on copies of the files. {#ransomware-10}
- [ ] Assume data may also have been stolen. Preserve [logs and memory](preserve-logs-memory) and check [who to notify and by when](legal-overview). {#ransomware-11}

## How far it spread

These commands only look. Replace words in CAPITALS with your own. Do not open or run encrypted or unknown files.

Files changed in the last 48 hours:

**Linux** · read-only
```bash
find /srv /home -xdev -type f -mtime -2 -ls | head -n 50
```

**macOS** · read-only
```bash
find /Users -xdev -type f -mtime -2 -ls | head -n 50
```

**Windows (PowerShell)** · read-only
```powershell
Get-ChildItem -Path C:\Users -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object LastWriteTime -gt (Get-Date).AddDays(-2) |
  Select-Object -First 50 FullName, LastWriteTime
```

Checksum of the ransom note (record it in the [evidence log](evidence-log)):

**Linux** · read-only
```bash
sha256sum RANSOM_NOTE_FILE
```

**macOS** · read-only
```bash
shasum -a 256 RANSOM_NOTE_FILE
```

**Windows (PowerShell)** · read-only
```powershell
Get-FileHash RANSOM_NOTE_FILE
```

Are Windows shadow copies still there (run as administrator):

**Windows** · read-only
```powershell
vssadmin list shadows
```

## Should you pay

- [ ] Do not pay or write to the attacker on your own. Talk to the police, your insurer and a lawyer first. {#ransomware-12}

Neither [No More Ransom](https://www.nomoreransom.org/en/ransomware-qa.html) nor the [UK National Cyber Security Centre (NCSC)](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks) recommends paying: there is no guarantee you get your data back, the infection stays, the money funds criminals and stolen data may still be published.

There is also a legal risk: the EU forbids making funds available, directly or indirectly, to persons and bodies on its cyber-attack sanctions list ([Regulation (EU) 2019/796, Article 3](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0796)). You usually do not know who attacked you. Get written advice from a lawyer before any payment.

- [ ] Report to the [police](legal-police) and [NKSC](legal-nksc). Deadlines: [who to notify and by when](legal-overview). {#ransomware-13}

## Recovery

- [ ] First find and close the way in (stolen password, unpatched remote access, phishing email), or it will happen again. Need help: [responders](responders). {#ransomware-14}
- [ ] From a clean device, [change passwords and keys](credential-rotation). {#ransomware-15}
- [ ] Reinstall affected machines from trusted install media. Restore data following [backups and restore](backups-restore). {#ransomware-16}
- [ ] After reconnecting restored systems, watch sign-ins, new accounts and unusual network traffic closely. {#ransomware-17}
