---
id: legal-nksc
title: Pranešimas NKSC (Kibernetinio saugumo įstatymas ir TIS 2)
last_reviewed: 2027-01-01
sources:
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr
  - https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr
  - https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32022L2555
  - https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32024R2690
  - https://www.nksc.lt/kontaktai.html
  - https://www.nksc.lt/nivs-duk.html
  - https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf
---

NKSC – Nacionalinis kibernetinio saugumo centras. Jam privalo pranešti tik įmonės, įrašytos į Kibernetinio saugumo subjektų registrą. Visi kiti gali pranešti savanoriškai. Finansų įstaigoms, kurioms taikoma DORA, yra išimtis – žr. „Terminai“.

## Pirmi veiksmai

- [ ] Patikrinkite, ar esate registre: ieškokite NKSC pranešimo apie registraciją. Nerandate – rašykite registras@nksc.lt. {#legal-nksc-01}
- [ ] Nuspręskite, ar incidentas didelis (kriterijai žemiau). Abejojate – elkitės kaip su dideliu. {#legal-nksc-02}
- [ ] Per 24 val. pateikite ankstyvąjį perspėjimą. {#legal-nksc-03}
- [ ] Per 72 val. nuo sužinojimo pateikite pranešimą su pradiniu vertinimu. {#legal-nksc-04}
- [ ] Per mėnesį nuo ankstyvojo perspėjimo pateikite galutinę ataskaitą. {#legal-nksc-05}

## Ar jums privaloma

Pareigos atsiranda **tik nuo įregistravimo** NKSC tvarkomoje sistemoje dienos ([11 str. 2 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)).

Į registrą dažniausiai patenka įmonės, kurios dirba įstatymo 1 ar 2 priedo srityje ir yra didesnės už mažą įmonę: turi 50 ar daugiau darbuotojų arba viršija abi finansines ribas ([11 str. 3–4 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)). Tai, pavyzdžiui, energetika, transportas, sveikata, vanduo, debesijos ir IT paslaugos, maistas, kai kuri gamyba. 2 priedo srityse dar reikia, kad ši veikla duotų daugiau kaip 50 % metinių pajamų (11 str. 4 d. 1 p.).

Dydis nesvarbus, jei teikiate prieglobos (hostingo), domenų registravimo ar viešojo ryšio paslaugas.

## Ar incidentas didelis

Užtenka vieno iš trijų ([Nacionalinio plano 9 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)):

1. **Smarkiai sutriko arba gali sutrikti paslaugos** ir yra bent viena aplinkybė:
   - sistema neveikia 2 valandas ar ilgiau;
   - paveikta 1 000 arba 25 % klientų ar darbo vietų (imamas mažesnis skaičius);
   - paveikti tiek pat klientų duomenys;
   - prarastos ar atskleistos komercinės paslaptys;
   - paslauga sutriko visoje Lietuvoje arba kitoje ES ar NATO šalyje;
   - nebegalite vykdyti savo veiklai nustatytų teisės reikalavimų;
   - per 6 mėnesius tas pats pasikartojo ir nuostoliai siekia 2 punkto ribą.
2. **Nuostoliai** siekia ar gali siekti 500 000 Eur arba 5 % praėjusių metų apyvartos (imama mažesnė suma).
3. **Kiti žmonės ar įmonės** patyrė ar gali patirti didelę žalą: turtinę nuo 400 bazinių socialinių išmokų, neturtinę nuo 10 000 Eur, arba sutriko bent vieno žmogaus sveikata.

**IT, debesijos, duomenų centrų, DNS, el. prekyviečių ir patikimumo užtikrinimo paslaugų teikėjams** ribos kitos ir dažnai griežtesnės. Pavyzdžiui, IT priežiūros įmonei didelis incidentas yra jau tada, kai dėl įtariamai piktavališkų veiksmų pažeisti su paslauga susiję duomenys ([Reglamento (ES) 2024/2690 3–14 str.](https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32024R2690)).

## Terminai

**Didelis incidentas** ([18 str. 4 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr)):

| Dokumentas | Terminas | Nuo ko |
|---|---|---|
| Ankstyvasis perspėjimas | 24 val. | Nuo sužinojimo apie didelį incidentą |
| Pranešimas | 72 val. | Nuo to paties sužinojimo momento |
| Tarpinė ataskaita | NKSC nurodytas | Tik NKSC paprašius |
| Galutinė ataskaita | 1 mėnuo | Nuo ankstyvojo perspėjimo pateikimo |

**Finansų įstaigoms, kurioms taikoma DORA:** jei incidentas didelis pagal DORA, šios lentelės terminai netaikomi. Vietoj to praneškite Lietuvos bankui [DORA terminais](legal-dora) – pirmas pranešimas gali būti privalomas jau per 4 val. ([įstatymo 1 str. 3–5 d.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/f6958c2085dd11e495dc9901227533ee/asr), [Nutarimo Nr. 818 sąrašas](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)). Išimtis negalioja vien todėl, kad teikiate IT paslaugas finansų įstaigai.

> NEPATIKRINTA: ar finansų įstaiga, esanti registre, turi pranešti NKSC, kai incidentas nėra didelis pagal DORA. Nedideliems incidentams išimtis į sąrašą neįrašyta. Pasiklauskite NKSC (1843) arba Lietuvos banko, o kol neatsakė, laikykitės šio puslapio terminų.

Jei po mėnesio incidentas dar tęsiasi, pateikite pažangos ataskaitą, o galutinę – per mėnesį nuo suvaldymo. Kol incidentas tęsiasi, 72 val. pranešimo informaciją atnaujinkite kas mėnesį ([Plano 15 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)).

**Nedidelis incidentas** ([Plano 13 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr)): pranešimas per 72 val. nuo sužinojimo, galutinė ataskaita per mėnesį nuo pranešimo registravimo. Ataskaitos nereikia, jei viską pateikėte pranešime.

**Vos neįvykęs incidentas** (pvz., antivirusinė sustabdė failą ir žalos nėra): pranešti neprivaloma ([NKSC DUK](https://www.nksc.lt/nivs-duk.html)).

### Kada laikoma, kad sužinojote

Kai po pirmo įvertinimo esate pakankamai tikri, kad įvyko didelis incidentas ([Reglamentas (ES) 2024/2690](https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32024R2690), konstatuojamoji dalis dėl pranešimų; taikoma nurodytiems skaitmeninių paslaugų teikėjams). Vertinimo neatidėliokite. Saugiausia skaičiuoti nuo pirmo rimto įtarimo.

### Kuo Lietuva skiriasi nuo ES direktyvos

- Galutinės ataskaitos mėnuo Lietuvoje skaičiuojamas nuo **ankstyvojo perspėjimo**. [TIS 2 direktyvos 23 str.](https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32022L2555) jis skaičiuojamas nuo 72 val. pranešimo. Laikykitės lietuviško, ankstesnio termino.
- Lietuvoje privaloma pranešti ir apie **nedidelius** incidentus.
- Patikimumo užtikrinimo paslaugų teikėjams direktyvoje pranešimo terminas yra 24 val., o Lietuvos įstatyme šios išimties nėra. Laikykitės 24 val.

## Kaip pranešti

- **Registruoti subjektai:** per [Nacionalinę incidentų valdymo sistemą](https://incidentai.nksc.lt/). NKSC nurodo, kad pranešti privaloma automatiškai per API; savo sistemas pritaikyti reikia per 12 mėnesių nuo įregistravimo ([Nutarimo Nr. 818 3 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [NKSC DUK](https://www.nksc.lt/nivs-duk.html)). Jei dėl incidento negalite, pildykite formą sistemoje arba NKSC svetainėje, rašykite cert@nksc.lt arba skambinkite 1843 ([Plano 10–11 p.](https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/94365031a53411e8aa33fe8f0fea665f/asr), [kontaktai](https://www.nksc.lt/kontaktai.html)).
- **Visi kiti:** [forma gyventojams ir verslui](https://www.nksc.lt/pranesti-incidenta.html). Privalomi tik du laukai: el. paštas ir incidento aprašymas.

Jei jūsų paštas užšifruotas ar perimtas, rašykite iš kito adreso arba skambinkite.

> NEPATIKRINTA: kaip pranešti, kol API dar neprijungta, aiškaus nurodymo neradome. Nelaukite: terminas galioja, todėl pildykite formą sistemoje arba rašykite cert@nksc.lt.

> NEPATIKRINTA: sistemos incidentai.nksc.lt iš savo tinklo atidaryti negalėjome, todėl jos formos laukų nematėme. Nuoroda paskelbta nksc.lt.

> NEPATIKRINTA: NKSC dokumente parašyta, kad svarbiais atvejais budėtojas pasiekiamas visą parą, bet dokumentas yra 2019 m. ([RFC 2350](https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf)).

## O kaip CERT-LT

Atskirai pranešti nereikia. CERT-LT nuo 2018 m. sausio 1 d. yra NKSC dalis ([RFC 2350](https://www.nksc.lt/doc/en/NKSC-CERT-LT_RFC2350_EN.pdf)). Senas adresas cert.lt neveikia. Mokslo įstaigos LITNET tinkle turi savo tarnybą – [LITNET CERT](https://cert.litnet.lt/kontaktai/).

## Klientų informavimas

TIS 2 direktyva numato, kad prireikus apie didelį incidentą reikia nedelsiant informuoti ir paslaugų gavėjus (23 str. 1 d.).

> NEPATIKRINTA: Lietuvos įstatymo 18 straipsnyje tokios atskiros pareigos neradome. Informuoti klientus vis tiek verta, jei incidentas juos veikia, ir to gali reikalauti sutartis.

---
Tai bendro pobūdžio informacija, ne teisinė konsultacija.
