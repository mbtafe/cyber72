---
id: backups-restore
title: Atsarginės kopijos ir atkūrimas
last_reviewed: 2027-01-01
sources:
  - https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks
  - https://www.ncsc.gov.uk/collection/ransomware-resistant-backups
  - https://man7.org/linux/man-pages/man1/sha256sum.1.html
  - https://perldoc.perl.org/shasum
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - https://man7.org/linux/man-pages/man1/tar.1.html
  - https://www.postgresql.org/docs/current/app-pgrestore.html
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wbadmin-get-versions
  - https://docs.clamav.net/manual/Usage/Scanning.html
  - https://learn.microsoft.com/en-us/powershell/module/defender/start-mpscan
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Atsarginė kopija padeda tik tada, kai ji švari ir pilna. Pirma patikrinkite, tada atkurkite: skubant galima sugadinti paskutinę gerą kopiją.

## Apsaugokite kopijas

- [ ] Atjunkite kopijų diskus ir NAS nuo paveikto tinklo. Junkite tik prie tikrai švarių įrenginių ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-01}
- [ ] Sustabdykite kopijavimo užduotis ir automatinį senų versijų trynimą, kad užkrėsti duomenys nepakeistų gerų. {#backups-restore-02}
- [ ] Iš švaraus įrenginio pakeiskite kopijų sistemos ir debesijos paskyros slaptažodžius. Patikrinkite, ar niekas netrynė kopijų ir nepridėjo naudotojų. Kopijos dažnai tampa taikiniu ([NCSC](https://www.ncsc.gov.uk/collection/ransomware-resistant-backups)). {#backups-restore-03}
- [ ] Neatkurkite ant vienintelės kopijos ar į paveiktus diskus: jie dar reikalingi kaip įrodymai ir atsarga. {#backups-restore-04}

## Patikrinkite

- [ ] Peržiūrėkite turimas versijas ir rinkitės sukurtą prieš pirmą atakos požymį. Įsilaužėlis tinkle galėjo būti seniau, o užkratas patekti ir į kopijas ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-05}
- [ ] Patikrinkite, ar failai nesugadinti (kontrolinės sumos, archyvo turinys). {#backups-restore-06}
- [ ] Patikrinkite, ar yra viskas: duomenų bazės, bendri aplankai, paštas, nustatymai, licencijos ir kopijų šifravimo raktas ar slaptažodis. {#backups-restore-07}
- [ ] Bandomai atkurkite į atskirą švarų kompiuterį be ryšio su paveiktu tinklu. Atidarykite failus, paleiskite duomenų bazę. {#backups-restore-08}
- [ ] Prieš grąžindami duomenis į darbą, nuskenuokite juos antivirusine programa ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-09}
- [ ] Į [sprendimų žurnalą](decision-log) įrašykite, kurią versiją pasirinkote, kas ir kada. {#backups-restore-10}

## Komandos

Žodžius DIDŽIOSIOMIS raidėmis pakeiskite savais. Kontrolinė suma parodo tik tai, kad failas nepasikeitė nuo sumos sukūrimo – ne kad jis švarus.

Windows Server atsarginių kopijų versijos (paleiskite kaip administratorius, E: – kopijų diskas):

**Windows** · tik skaito
```powershell
wbadmin get versions -backupTarget:E:
```

Kontrolinių sumų patikra (jei sumas išsisaugojote iš anksto):

**Linux** · tik skaito
```bash
sha256sum -c SHA256SUMS
```

**macOS** · tik skaito
```bash
shasum -a 256 -c SHA256SUMS
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-FileHash BACKUP_FILE
```

Ar archyvas atsidaro ir kas jame:

**Linux, macOS** · tik skaito
```bash
tar -tzf BACKUP_FILE
```

PostgreSQL kopijos turinys (tik „custom“ ar kito archyvo formato kopijoms):

**Linux, macOS, Windows** · tik skaito
```bash
pg_restore --list DUMP_FILE
```

Bandomasis atkūrimas į naują tuščią aplanką, tik švariame kompiuteryje:

**Linux, macOS** · KEIČIA BŪSENĄ
```bash
mkdir restore-test && tar -xzf BACKUP_FILE -C restore-test
```

Atkurtų failų skenavimas. „ClamAV“ be parinkties `--remove` failų netrina; „Defender“ radinius gali perkelti į karantiną.

**Linux, macOS (ClamAV)** · tik skaito
```bash
clamscan --recursive restore-test
```

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
Start-MpScan -ScanType CustomScan -ScanPath E:\restore-test
```

## Atkūrimo tvarka

Tai rekomenduojama tvarka. Pritaikykite ją savo verslui: kas svarbiausia, nuspręskite dabar.

- [ ] Švarus tinklas ir švarus administratoriaus kompiuteris. Per juos atkuriama visa kita. {#backups-restore-11}
- [ ] Paskyros ir prisijungimas (Active Directory, Entra, Google) su naujais slaptažodžiais. Jais remiasi visos kitos sistemos ([keitimo tvarka](credential-rotation)). {#backups-restore-12}
- [ ] Ugniasienė, VPN ir [DNS](dns-domain). Jie lemia, kas pasieks atkurtas sistemas. {#backups-restore-13}
- [ ] Žurnalų rinkimas ir apsaugos programos. Be jų nepamatysite, jei įsilaužėlis grįš. {#backups-restore-14}
- [ ] Atsarginių kopijų ir virtualizacijos serveriai. Jų reikia visam likusiam atkūrimui. {#backups-restore-15}
- [ ] Duomenų bazės. Nuo jų priklauso programos. {#backups-restore-16}
- [ ] Programos, be kurių verslas neuždirba: apskaita, užsakymai, gamyba. {#backups-restore-17}
- [ ] Bendri aplankai ir savas pašto serveris (paštą kelkite aukščiau, jei kitaip negalite bendrauti). {#backups-restore-18}
- [ ] Darbuotojų kompiuteriai: įdiekite iš naujo, o ne „išvalykite“. {#backups-restore-19}
- [ ] Sistemas junkite po vieną ir stebėkite. Kai viskas veikia, padarykite naują kopiją ir laikykite vieną atjungtą. {#backups-restore-20}
