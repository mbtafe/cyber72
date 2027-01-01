---
id: playbook
title: Pirmos 72 valandos
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://csrc.nist.gov/pubs/sp/800/61/r3/final
  - https://www.rfc-editor.org/rfc/rfc3227.txt
  - https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/recovering/1-immediate-activities
---

Eikite iš viršaus į apačią. Žymėkite, ką padarėte, ir rašykite laiką. Ko nežinote, taip ir užrašykite – nespėliokite.

Laiko rėžiai rodo darbų eilę, o ne teisinius terminus. Terminai – puslapyje [Kam ir iki kada pranešti](legal-overview).

## 0–1 val.: sustabdykite plitimą, nieko nesunaikinkite

### Tuoj pat

- [ ] Užrašykite datą, laiką ir ką tiksliai pastebėjote. Pradėkite [incidento žurnalą](incident-log). {#playbook-01}
- [ ] Paskirkite vieną žmogų, kuris priima sprendimus, ir vieną, kuris atlieka techninius darbus. Sprendimus rašykite į [sprendimų žurnalą](decision-log). {#playbook-02}
- [ ] Jei dingo pinigai ar mokėjimas nuėjo į svetimą sąskaitą, dabar skambinkite į banką ([kontaktai](contacts)). {#playbook-03}
- [ ] Tarkitės telefonu ar kitu kanalu, kurio įsilaužėlis neskaito. Ne įtartinu el. paštu ar pokalbių programa. {#playbook-04}
- [ ] Perskaitykite, [ko nedaryti](do-not). Tai trunka dvi minutes. {#playbook-05}

### Apribokite

- [ ] Atjunkite paveiktus kompiuterius ir serverius nuo tinklo (kabelį, Wi-Fi), bet palikite įjungtus: [kaip izoliuoti](isolate). {#playbook-06}
- [ ] Perimta el. pašto ar administratoriaus paskyra? Užblokuokite prisijungimą ir nutraukite aktyvias sesijas: [el. paštas](email-bec), [slaptažodžių keitimo eilė](credential-rotation). {#playbook-07}
- [ ] Apsaugokite atsargines kopijas: atjunkite kopijų diskus ir sustabdykite automatinį kopijavimą, sinchronizavimą ir senų kopijų trynimą. {#playbook-08}

### Išsaugokite

- [ ] Nufotografuokite ekranus: išpirkos raštelį, klaidas, įtartinus laiškus. {#playbook-09}

## 1–4 val.: įkalčiai ir mastas

### Išsaugokite

- [ ] Prieš ką nors keisdami, padarykite svarbiausių paveiktų įrenginių atminties ir disko kopiją arba virtualios mašinos momentinę kopiją: [įkalčių išsaugojimas](preserve-logs-memory). {#playbook-10}
- [ ] Eksportuokite žurnalus, kurie su laiku išsitrina: prisijungimų, el. pašto, ugniasienės, VPN, debesijos. Kiekvieną įrašykite į [įkalčių žurnalą](evidence-log). {#playbook-11}

### Įvertinkite

- [ ] Surašykite paveiktas sistemas, paskyras ir duomenis. Kas neveikia? Kiek darbuotojų ir klientų tai liečia? {#playbook-12}
- [ ] Nustatykite ankstyviausią požymį: kada ir kur viskas prasidėjo. {#playbook-13}
- [ ] Atsidarykite savo atvejo instrukciją: [išpirkos virusas](ransomware), [el. pašto sukčiavimas](email-bec), [svetainė ar serveris](web-server), [debesija ir SaaS](cloud-saas), [domenas ir DNS](dns-domain), [tiekėjas](supply-chain). {#playbook-14}
- [ ] Nuspręskite, ar reikia [specialistų iš išorės](responders). Jei turite kibernetinį draudimą, [pirmiausia skambinkite draudikui](legal-insurer-bank). {#playbook-15}

### Praneškite

- [ ] Patikrinkite, [kam ir iki kada privalote pranešti](legal-overview). Darykite tai dabar: kai kurie terminai skaičiuojami valandomis. {#playbook-16}

## 4–24 val.: uždarykite įėjimą ir praneškite

### Apribokite

- [ ] Iš švaraus įrenginio pakeiskite slaptažodžius ir raktus [nurodyta eile](credential-rotation). {#playbook-17}
- [ ] Uždarykite įsilaužėlio kelius: išjunkite (netrinkite) nežinomas paskyras, atšaukite raktus, uždarykite iš interneto pasiekiamą nuotolinę prieigą ir administravimo puslapius. {#playbook-18}
- [ ] Ieškokite kitų paliktų įėjimų: naujų vartotojų, laiškų persiuntimo taisyklių, suplanuotų užduočių, OAuth programėlių, SSH raktų. {#playbook-19}
- [ ] Jei įtariate tiekėją, IT paslaugų įmonę ar programos atnaujinimą, atsidarykite [tiekimo grandinės instrukciją](supply-chain). {#playbook-20}

### Įvertinkite

- [ ] Ar asmens duomenys buvo pasiekti, pavogti, sugadinti ar prarasti? Užrašykite atsakymą ir kuo jis pagrįstas ([VDAI pranešimas](legal-vdai)). {#playbook-21}
- [ ] Patikrinkite, ar atsarginės kopijos švarios ir pilnos: [kopijos ir atkūrimas](backups-restore). Dar neatkurkite. {#playbook-22}

### Praneškite

- [ ] Išsiųskite privalomus pranešimus. Nelaukite, kol viską sužinosite: [terminai](legal-overview), [NKSC ankstyvasis perspėjimas](nksc-early-warning), [pranešimas VDAI](vdai-breach). {#playbook-23}
- [ ] Jei tai nusikaltimas, [praneškite policijai](legal-police) ([pareiškimo šablonas](police-complaint)). {#playbook-24}
- [ ] Pasakykite darbuotojams, kas nutiko, ką daryti ir kas kalba su išore ([šablonas](staff-notice)). {#playbook-25}
- [ ] Telefonu įspėkite partnerius, kuriuos tai gali paveikti, pavyzdžiui, suklastotomis sąskaitomis iš jūsų pašto ([šablonas](customer-partner-notice)). {#playbook-26}

## 24–72 val.: atkurkite kontroliuojamai

### Atkurkite

- [ ] Sutarkite, kokia eile atkursite sistemas: [atkūrimo eilė](backups-restore). {#playbook-27}
- [ ] Paveiktus įrenginius diekite iš naujo iš švarių laikmenų. Vien „išvalyti“ neužtenka. {#playbook-28}
- [ ] Pirmiausia atkurkite atskirame tinkle, patikrinkite ir tik tada junkite prie bendro. {#playbook-29}
- [ ] Prieš prijungdami įsitikinkite: slaptažodžiai pakeisti, dviejų veiksnių autentifikavimas (MFA) įjungtas, spraga užtaisyta. {#playbook-30}
- [ ] Atidžiai stebėkite prisijungimus, naujas paskyras ir neįprastą išeinantį srautą. {#playbook-31}

### Įvertinkite ir praneškite

- [ ] Dar kartą įvertinkite mastą. Naujus faktus perduokite institucijoms, kurioms jau pranešėte. {#playbook-32}
- [ ] Jei privaloma, informuokite paveiktus žmones: [kada tai būtina](legal-vdai), [šablonas](data-subject-notice). {#playbook-33}
- [ ] Iš naujo peržiūrėkite [visus terminus](legal-overview). {#playbook-34}
- [ ] Sudarykite pamainas. Žmonės turi pamiegoti ir pavalgyti – pavargę klysta. {#playbook-35}

## Vėliau

- [ ] Jei privaloma, pateikite [galutinę ataskaitą](legal-nksc). {#playbook-36}
- [ ] Aptarkite incidentą neieškodami kaltų: kaip įsilaužė, kas pavyko, 3–5 pataisymai su atsakingu žmogumi ir data ([šablonas](post-incident-review)). {#playbook-37}
- [ ] Įkalčius ir žurnalus saugokite. Prieš trindami pasitarkite su teisininku, policija ir draudiku. {#playbook-38}
- [ ] Kelias savaites stebėkite atidžiau: pavogti duomenys gali būti panaudoti vėliau. {#playbook-39}
- [ ] Atnaujinkite [pasiruošimo sąrašą](prepare). {#playbook-40}
