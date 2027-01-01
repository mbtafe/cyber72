---
id: preserve-logs-memory
title: Išsaugokite įrodymus: atmintį, diskus ir žurnalus
last_reviewed: 2027-01-01
sources:
  - https://www.rfc-editor.org/rfc/rfc3227
  - https://csrc.nist.gov/pubs/sp/800/86/final
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://github.com/microsoft/avml
  - https://github.com/Velocidex/WinPmem
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/manage-bde-protectors
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wevtutil
  - https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance
  - https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - https://learn.microsoft.com/en-us/cli/azure/snapshot
  - https://docs.aws.amazon.com/cli/latest/reference/ec2/create-snapshot.html
  - https://docs.cloud.google.com/sdk/gcloud/reference/compute/snapshots/create
  - https://man7.org/linux/man-pages/man1/ps.1.html
  - https://man7.org/linux/man-pages/man8/ss.8.html
  - https://man7.org/linux/man-pages/man8/ip.8.html
  - https://man7.org/linux/man-pages/man1/last.1.html
  - https://man7.org/linux/man-pages/man8/lsblk.8.html
  - https://man7.org/linux/man-pages/man1/dd.1.html
  - https://www.freedesktop.org/software/systemd/man/latest/journalctl.html
  - https://man7.org/linux/man-pages/man1/tar.1.html
  - https://man7.org/linux/man-pages/man1/sha256sum.1.html
  - https://developer.apple.com/documentation/os/viewing-log-messages
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Įrodymai dingsta greitai. Rinkite nuo trumpiausiai išliekančių: atmintis, diskai, žurnalai ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). Jei gali prireikti policijos ar draudiko, pirma pagalvokite apie [specialistą](responders).

## Prieš pradedant

- [ ] Pradėkite [įrodymų žurnalą](evidence-log): kas, kada, kur, ką padarė. {#preserve-logs-memory-01}
- [ ] Paruoškite tuščią išorinį diską. Į paveiktą diską nieko nerašykite ir nediekite. {#preserve-logs-memory-02}
- [ ] Įrankius paleiskite iš išorinės laikmenos. Nepasitikėkite programomis paveiktoje sistemoje ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). {#preserve-logs-memory-03}
- [ ] Neišjunkite ir neperkraukite, kol nesurinkta atmintis ([kaip atjungti](isolate)). {#preserve-logs-memory-04}
- [ ] Palyginkite įrenginio laikrodį su tikru laiku ir užsirašykite skirtumą. {#preserve-logs-memory-05}

## 1. Dabartinė būsena

Komandos įrašo failus. `/mnt/evidence`, `E:\evidence` ir `/Volumes/EVIDENCE` pakeiskite savo išorinio disko aplanku. Vykdykite kaip administratorius.

- [ ] Išsaugokite procesus, tinklo ryšius ir prisijungusius naudotojus. {#preserve-logs-memory-06}

**Linux** · KEIČIA BŪSENĄ
```bash
sudo sh -c 'cd /mnt/evidence || exit 1
date -u > time.txt
ps -eo pid,ppid,user,lstart,args > processes.txt
ss -tunap > connections.txt
ip addr > addresses.txt
ip neigh > neighbours.txt
who > sessions.txt
last -i > logins.txt'
```

Jei matote `last: not found` (pvz., Debian 13), tęskite: kiti failai išsaugoti, o prisijungimai yra ir sistemos žurnale (5 skyrius).

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
(Get-Date).ToUniversalTime() | Out-File E:\evidence\time.txt
Get-CimInstance -ClassName Win32_Process | Select-Object ProcessId,ParentProcessId,CreationDate,CommandLine | Export-Csv E:\evidence\processes.csv -NoTypeInformation
Get-NetTCPConnection | Export-Csv E:\evidence\connections.csv -NoTypeInformation
```

**macOS** · KEIČIA BŪSENĄ
```bash
sudo sh -c 'cd /Volumes/EVIDENCE || exit 1
date -u > time.txt
ps -axo pid,ppid,user,lstart,command > processes.txt
lsof -nP -i > connections.txt
who > sessions.txt
last > logins.txt'
```

## 2. Atmintis

- [ ] Nukopijuokite atmintį (RAM). Kopijoje gali būti slaptažodžių, todėl saugokite ją kaip paslaptį. {#preserve-logs-memory-07}
- [ ] Virtuali mašina: jei virtualizacijos platforma leidžia momentinę kopiją su atmintimi, padarykite ją. {#preserve-logs-memory-08}

Linux: [AVML](https://github.com/microsoft/avml) neveikia, jei įjungtas „kernel lockdown“. Windows: [WinPmem](https://github.com/Velocidex/WinPmem) įkelia tvarkyklę. Abu įrankius atsisiųskite švariame kompiuteryje tik iš šių puslapių.

**Linux** · KEIČIA BŪSENĄ
```bash
cd /mnt/evidence && sudo ./avml acquire memory.lime
```

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
E:\tools\winpmem_mini_x64.exe E:\evidence\memory.raw
```

> NEPATIKRINTA: neradome patvirtinto paprasto būdo nukopijuoti visą dabartinių „Mac“ atmintį. Neperkraukite, palikite įjungtą ir kvieskite specialistą.

## 3. Šifravimo raktai

- [ ] Jei diskas šifruotas, prieš išjungdami įsitikinkite, kad turite atkūrimo raktą. Užsirašykite jį ir laikykite saugiai. {#preserve-logs-memory-09}

**Windows (PowerShell)** · tik skaito
```powershell
manage-bde -protectors -get C:
```

**macOS** · tik skaito
```bash
fdesetup status
```

## 4. Diskai

- [ ] Debesyje padarykite kiekvieno paveikto disko momentinę kopiją (snapshot). Ji gali kainuoti. {#preserve-logs-memory-10}

Momentinėje kopijoje yra tik tai, kas jau įrašyta į diską ([AWS](https://docs.aws.amazon.com/cli/latest/reference/ec2/create-snapshot.html)), todėl atmintį surinkite pirma.

**AWS CLI** · KEIČIA BŪSENĄ
```bash
aws ec2 create-snapshot --volume-id VOLUME_ID --description "incident"
```

**Azure CLI** · KEIČIA BŪSENĄ
```bash
az snapshot create --resource-group RESOURCE_GROUP --name SNAPSHOT_NAME --source DISK_ID
```

**gcloud** · KEIČIA BŪSENĄ
```bash
gcloud compute snapshots create SNAPSHOT_NAME --source-disk=DISK_NAME --source-disk-zone=ZONE
```

- [ ] Fizinio kompiuterio disko kopiją geriausia patikėti specialistui. Darydami patys, kopijuokite į didesnį išorinį diską. {#preserve-logs-memory-11}

Veikiančios sistemos disko kopija gali būti nenuosekli; tai užsirašykite įrodymų žurnale.

**Linux** · tik skaito
```bash
lsblk -o NAME,SIZE,TYPE,MOUNTPOINT
```

**macOS** · tik skaito
```bash
diskutil list
```

Įspėjimas: sukeitę `if=` ir `of=` sunaikinsite originalų diską. Du kartus patikrinkite disko pavadinimą.

**Linux** · KEIČIA BŪSENĄ
```bash
sudo dd if=/dev/SOURCE_DISK of=/mnt/evidence/disk.img bs=4M conv=noerror,sync status=progress
```

## 5. Žurnalai

- [ ] Nukopijuokite žurnalus dabar, kol seni įrašai neperrašyti. Pirma tuos, kurie dingsta greičiausiai ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#preserve-logs-memory-12}
- [ ] Eksportuokite maršrutizatoriaus, ugniasienės ir VPN žurnalus per jų valdymo skydą. {#preserve-logs-memory-13}
- [ ] El. paštas, „Microsoft 365“, „Google Workspace“ ir debesys: [el. pašto ataka](email-bec), [debesija ir SaaS](cloud-saas). {#preserve-logs-memory-14}

`tar` pakeičia failų prieigos laiką ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). Jei darote disko kopiją, darykite ją pirma.

**Linux** · tik skaito
```bash
journalctl --list-boots
```

**Linux** · KEIČIA BŪSENĄ
```bash
sudo sh -c 'journalctl --utc -o export > /mnt/evidence/journal.export'
sudo tar -czpf /mnt/evidence/var-log.tar.gz /var/log
```

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
wevtutil epl Security E:\evidence\Security.evtx
wevtutil epl System E:\evidence\System.evtx
wevtutil epl Application E:\evidence\Application.evtx
wevtutil epl "Microsoft-Windows-PowerShell/Operational" E:\evidence\PowerShell.evtx
```

**macOS** · tik skaito
```bash
/usr/bin/log show --last 1h
```

**macOS** · KEIČIA BŪSENĄ
```bash
sudo /usr/bin/log collect --last 7d --output /Volumes/EVIDENCE/mac.logarchive
```

## 6. Kontrolinės sumos (hash) ir perdavimas

- [ ] Suskaičiuokite failų SHA-256 kontrolines sumas: jos parodys, ar failai vėliau nepakeisti. {#preserve-logs-memory-15}

**Linux** · KEIČIA BŪSENĄ
```bash
sudo sh -c 'cd /mnt/evidence && find . -type f ! -name SHA256SUMS -exec sha256sum {} + > SHA256SUMS'
```

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
Get-ChildItem E:\evidence -File -Recurse | Get-FileHash -Algorithm SHA256 | Export-Csv E:\SHA256SUMS.csv -NoTypeInformation
```

**macOS** · KEIČIA BŪSENĄ
```bash
cd /Volumes/EVIDENCE && find . -type f ! -name SHA256SUMS -exec shasum -a 256 {} + > SHA256SUMS
```

Patikrinimas vėliau:

**Linux** · tik skaito
```bash
cd /mnt/evidence && sha256sum -c SHA256SUMS
```

**macOS** · tik skaito
```bash
cd /Volumes/EVIDENCE && shasum -a 256 -c SHA256SUMS
```

- [ ] Diską laikykite atjungtą ir saugioje vietoje. Analizuokite tik kopijas. {#preserve-logs-memory-16}
- [ ] Kiekvieną perdavimą įrašykite į [įrodymų žurnalą](evidence-log): iš ko, kam, kada ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227); daugiau – [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final)). {#preserve-logs-memory-17}
