---
id: supply-chain
title: Pažeistas tiekėjas ar programinė įranga (tiekimo grandinė)
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/get-localgroupmember
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/disable-localuser
  - https://man7.org/linux/man-pages/man1/getent.1.html
  - https://man7.org/linux/man-pages/man8/usermod.8.html
  - https://docs.npmjs.com/cli/v11/commands/npm-ls/
  - https://docs.npmjs.com/cli/v11/commands/npm-ci/
  - https://docs.npmjs.com/cli/v11/using-npm/config/
  - https://docs.npmjs.com/verifying-registry-signatures/
  - https://docs.npmjs.com/cli/v11/commands/npm-token/
  - https://man7.org/linux/man-pages/man1/grep.1.html
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-string
  - https://pip.pypa.io/en/stable/cli/pip_show/
  - https://docs.github.com/en/actions/reference/security/secure-use
  - https://cli.github.com/manual/gh_run_list
  - https://cli.github.com/manual/gh_workflow_disable
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Pažeistas jūsų tiekėjas, IT paslaugų teikėjas, programos atnaujinimas ar naudojamas kodo paketas. Kol neįsitikinote kitaip, laikykite paveiktu viską, ką jis galėjo pasiekti.

## Išsiaiškinkite

- [ ] Susisiekite su tiekėju jau žinomu telefonu (ne iš gauto laiško). Klauskite: kas nutiko, nuo kada, kurios versijos, kokie požymiai. {#supply-chain-01}
- [ ] Surašykite, ką tiekėjas ar programa gali pasiekti: paskyras, VPN, nuotolinio valdymo įrankius, API raktus, duomenis. {#supply-chain-02}
- [ ] Patikrinkite sutartį: per kiek laiko tiekėjas turi pranešti ir kokius žurnalus privalo pateikti. Paprašykite jų raštu. {#supply-chain-03}

## Nutraukite prieigą

- [ ] Išjunkite (neištrinkite) tiekėjo paskyras, VPN, nuotolinę prieigą, API raktus ir OAuth programas, kol neišsiaiškinta ([debesijos paslaugos](cloud-saas)). Nebereikalingas teikėjų paskyras palikite išjungtas ([CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a)). {#supply-chain-04}
- [ ] Kai prieigą grąžinate IT teikėjui, reikalaukite dviejų veiksnių autentifikacijos ir stebėkite prisijungimus ([CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a)). {#supply-chain-05}
- [ ] Užkrėstas atnaujinimas? Sustabdykite automatinius atnaujinimus ir [izoliuokite](isolate) kompiuterius, kur jis įdiegtas. Šalinkite tik išsaugoję įrodymus. {#supply-chain-06}

Kas turi administratoriaus teises (macOS: „System Settings“ → „Users & Groups“):

**Windows (PowerShell)** · tik skaito
```powershell
Get-LocalGroupMember -Group "Administrators"
```

**Linux** · tik skaito
```bash
getent group sudo wheel
```

Išjungti vietinę tiekėjo paskyrą (paskyra lieka, prisijungti nebegalima). Reikia administratoriaus teisių:

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
Disable-LocalUser -Name "USER_NAME"
```

**Linux** · KEIČIA BŪSENĄ
```bash
sudo usermod --lock --expiredate 1 USER_NAME
```

## Kodo paketai ir CI/CD

Šis skyrius – jei turite programuotoją ar savo kodą. Komandas paleiskite projekto aplanke.

- [ ] Priklausomybių užrakinimo failuose suraskite blogą paketą ir versiją. {#supply-chain-07}

**Linux, macOS (npm)** · tik skaito
```bash
npm ls PACKAGE_NAME --all --package-lock-only
grep -n -F 'node_modules/PACKAGE_NAME' package-lock.json
```

**Windows (PowerShell, npm)** · tik skaito
```powershell
Select-String -Path package-lock.json -SimpleMatch -Pattern 'node_modules/PACKAGE_NAME'
```

**Linux, macOS (Python)** · tik skaito
```bash
python3 -m pip show PACKAGE_NAME
```

- [ ] Jei bloga versija buvo įdiegta ar paleista kompiuteryje ar CI serveryje, laikykite atskleistais visus ten buvusius slaptažodžius ir raktus: [pakeiskite juos](credential-rotation), o aplinką sukurkite iš naujo. {#supply-chain-08}
- [ ] Iš naujo diekite iš švaraus užrakinimo failo su išjungtais [diegimo scenarijais](https://docs.npmjs.com/cli/v11/using-npm/config/). `npm ci` [ištrina `node_modules`](https://docs.npmjs.com/cli/v11/commands/npm-ci/), todėl jei reikia įrodymų, pirma jį nukopijuokite. {#supply-chain-09}

**Linux, macOS, Windows (npm)** · KEIČIA BŪSENĄ
```bash
npm ci --ignore-scripts
```

- [ ] Patikrinkite [paketų parašus](https://docs.npmjs.com/verifying-registry-signatures/). Tai parodo, kad paketas toks, kokį paskelbė registras, bet ne kad jis saugus. {#supply-chain-10}

**Linux, macOS, Windows (npm)** · tik skaito
```bash
npm audit signatures
```

- [ ] „GitHub Actions“: raskite naudojamus svetimus veiksmus, patikrinkite, kas paleista, įtartiną darbo eigą išjunkite. Veiksmų versijas [nurodykite pilnu commit SHA](https://docs.github.com/en/actions/reference/security/secure-use). {#supply-chain-11}

**Linux, macOS** · tik skaito
```bash
grep -rn 'uses:' .github/workflows
```

**GitHub CLI** · tik skaito
```bash
gh run list --repo OWNER/REPO --limit 50
```

**GitHub CLI** · KEIČIA BŪSENĄ
```bash
gh workflow disable WORKFLOW --repo OWNER/REPO
```

- [ ] Patys skelbiate npm paketus? Patikrinkite, ar neatsirado nežinomų versijų, ir [atšaukite žetonus](https://docs.npmjs.com/cli/v11/commands/npm-token/). {#supply-chain-12}

**npm** · tik skaito
```bash
npm token list
```

**npm** · KEIČIA BŪSENĄ
```bash
npm token revoke TOKEN_ID
```

## Praneškite

- [ ] Jei per jus galėjo nukentėti jūsų klientai, įspėkite juos ir patikrinkite [kam bei iki kada pranešti](legal-overview). {#supply-chain-13}
