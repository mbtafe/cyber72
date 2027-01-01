---
id: ransomware
title: Išpirkos reikalaujanti programa (ransomware)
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

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Failai užšifruoti arba matote reikalavimą sumokėti. Kol kas nemokėkite, nieko netrinkite ir neperdiekite. Eikite per sąrašą iš viršaus.

## Pirmos minutės

- [ ] Atjunkite paveiktus kompiuterius ir serverius nuo tinklo (kabelį, Wi-Fi). Kaip – žr. [izoliavimas](isolate). {#ransomware-01}
- [ ] Jei pavyksta atjungti nuo tinklo, neišjunkite. Išjungus dingsta atmintyje esantys įrodymai. Išjunkite tik tada, kai atjungti nepavyksta ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#ransomware-02}
- [ ] Atjunkite atsarginių kopijų diskus ir sustabdykite kopijavimo bei sinchronizavimo užduotis. Nejunkite kopijų prie užkrėsto kompiuterio. {#ransomware-03}
- [ ] Tarkitės telefonu arba gyvai, ne įmonės paštu ar pokalbių programa – įsilaužėlis gali juos skaityti. {#ransomware-04}
- [ ] Užsirašykite, kada pastebėjote ir ką matėte. Naudokite [incidento žurnalą](incident-log). {#ransomware-05}
- [ ] Turite kibernetinį draudimą? Paskambinkite draudikui prieš samdydami specialistus ar atsakydami įsilaužėliui ([draudikas ir bankas](legal-insurer-bank)). {#ransomware-06}

## Kas jus užpuolė

- [ ] Nufotografuokite reikalavimą. Reikalavimo failą ir kelis mažus užšifruotus failus be jautrių duomenų nukopijuokite į naują USB laikmeną, skirtą tik tam. {#ransomware-07}
- [ ] Iš švaraus kompiuterio patikrinkite per [No More Ransom „Crypto Sheriff“](https://www.nomoreransom.org/crypto-sheriff.php?lang=en), ar yra nemokamas iššifravimo įrankis. {#ransomware-08}
- [ ] Įrankio dar nėra? Saugokite užšifruotus failus ir reikalavimą: [No More Ransom](https://www.nomoreransom.org/en/ransomware-qa.html) naujus raktus skelbia vėliau. {#ransomware-09}
- [ ] Prieš naudodami iššifravimo įrankį, pašalinkite kenkėjišką programą, kitaip ji užšifruos iš naujo ([No More Ransom](https://www.nomoreransom.org/en/decryption-tools.html)). Dirbkite su failų kopijomis. {#ransomware-10}
- [ ] Laikykite, kad duomenys galėjo būti ir pavogti. Išsaugokite [žurnalus ir atmintį](preserve-logs-memory) ir patikrinkite [kam bei iki kada pranešti](legal-overview). {#ransomware-11}

## Kiek išplito

Komandos tik ieško ir rodo. Žodžius DIDŽIOSIOMIS raidėmis pakeiskite savais. Užšifruotų ar nežinomų failų neatidarinėkite ir nepaleiskite.

Per pastarąsias 48 val. pakeisti failai:

**Linux** · tik skaito
```bash
find /srv /home -xdev -type f -mtime -2 -ls | head -n 50
```

**macOS** · tik skaito
```bash
find /Users -xdev -type f -mtime -2 -ls | head -n 50
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-ChildItem -Path C:\Users -Recurse -File -ErrorAction SilentlyContinue |
  Where-Object LastWriteTime -gt (Get-Date).AddDays(-2) |
  Select-Object -First 50 FullName, LastWriteTime
```

Reikalavimo failo kontrolinė suma (įrašykite į [įrodymų žurnalą](evidence-log)):

**Linux** · tik skaito
```bash
sha256sum RANSOM_NOTE_FILE
```

**macOS** · tik skaito
```bash
shasum -a 256 RANSOM_NOTE_FILE
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-FileHash RANSOM_NOTE_FILE
```

Ar liko Windows šešėlinės kopijos (paleiskite kaip administratorius):

**Windows** · tik skaito
```powershell
vssadmin list shadows
```

## Ar mokėti

- [ ] Patys nemokėkite ir nerašykite įsilaužėliui. Pirma pasitarkite su policija, draudiku ir teisininku. {#ransomware-12}

Mokėti nerekomenduoja nei [No More Ransom](https://www.nomoreransom.org/en/ransomware-qa.html), nei [JK kibernetinio saugumo centras (NCSC)](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks): negarantuojama, kad atgausite duomenis, užkratas lieka sistemoje, pinigai finansuoja nusikaltėlius, o pavogtus duomenis vis tiek gali paskelbti.

Yra ir teisinė rizika: ES draudžia tiesiogiai ar netiesiogiai suteikti lėšų asmenims ir subjektams, įtrauktiems į ES sankcijų už kibernetinius išpuolius sąrašą ([Reglamento (ES) 2019/796 3 straipsnis](https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32019R0796)). Dažniausiai nežinosite, kas užpuolė. Prieš bet kokį mokėjimą gaukite rašytinę teisininko išvadą.

- [ ] Praneškite [policijai](legal-police) ir [NKSC](legal-nksc). Terminus rasite puslapyje [kam ir iki kada pranešti](legal-overview). {#ransomware-13}

## Atkūrimas

- [ ] Pirma išsiaiškinkite ir uždarykite, kaip įsibrauta (pavogtas slaptažodis, neatnaujinta nuotolinė prieiga, apgaulingas laiškas), kitaip pasikartos. Reikia pagalbos – [kas gali padėti](responders). {#ransomware-14}
- [ ] Iš švaraus įrenginio [pakeiskite slaptažodžius ir raktus](credential-rotation). {#ransomware-15}
- [ ] Paveiktus kompiuterius įdiekite iš naujo iš patikimos laikmenos. Duomenis atkurkite pagal [atsarginių kopijų instrukciją](backups-restore). {#ransomware-16}
- [ ] Prijungę atkurtas sistemas, atidžiai stebėkite prisijungimus, naujas paskyras ir neįprastą tinklo srautą. {#ransomware-17}
