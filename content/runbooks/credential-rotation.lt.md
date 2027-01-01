---
id: credential-rotation
title: Slaptažodžių ir raktų keitimas
last_reviewed: 2027-01-01
sources:
  - https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
  - https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account
  - https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-userdevicesettings
  - https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention
  - https://knowledge.workspace.google.com/admin/security/manage-a-users-security-settings
  - https://knowledge.workspace.google.com/admin/support/troubleshooting/identify-and-secure-compromised-accounts
  - https://man7.org/linux/man-pages/man8/wg.8.html
  - https://man.openbsd.org/ssh-keygen.1
  - https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh_keymanagement
  - https://cli.github.com/manual/gh_repo_deploy-key_list
  - https://cli.github.com/manual/gh_secret_list
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
  - https://www.postgresql.org/docs/current/app-psql.html
  - https://dev.mysql.com/doc/refman/8.4/en/alter-user.html
  - https://man7.org/linux/man-pages/man1/find.1.html
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Keiskite šia tvarka: pirmiausia tai, kas leidžia pakeisti visa kita, paskiausiai tai, kas veikia tik iš vidaus. Jei įsilaužėlis dar yra serveryje, pirma jį [izoliuokite](isolate), kitaip jis perskaitys ir naujus slaptažodžius.

## Prieš pradedant

- [ ] Dirbkite švariu įrenginiu, kurio incidentas nepalietė, pavyzdžiui, per telefono interneto prieigos tašką. {#credential-rotation-01}
- [ ] Pirma išsaugokite žurnalus: [kaip išsaugoti įrodymus](preserve-logs-memory). Kai kurie prisijungimų žurnalai saugomi tik 7 dienas. {#credential-rotation-02}
- [ ] Susirašykite sąrašą: koks slaptažodis ar raktas, kieno, kur naudojamas, kada pakeistas. Žymėkite [incidento žurnale](incident-log). {#credential-rotation-03}
- [ ] Naujų slaptažodžių nesiųskite paštu ar pokalbių programa, į kurią galėjo būti įsilaužta. Pasakykite telefonu arba gyvai. {#credential-rotation-04}

## 1. Tapatybės teikėjas: Microsoft Entra arba Google Workspace

Kodėl pirmiausia: jis atveria paštą, failus ir vienkartinį prisijungimą prie kitų sistemų. Kas jį valdo, tas gali pakeisti ir kitus slaptažodžius.

- [ ] Patikrinkite, ar vis dar turite atsarginę administratoriaus paskyrą (angl. break-glass) ir ar ja niekas nepasinaudojo. Tokių tik debesyje esančių paskyrų turėkite bent dvi. {#credential-rotation-05}
- [ ] Pirma pakeiskite administratorių, tada paveiktų naudotojų slaptažodžius. {#credential-rotation-06}
- [ ] Nutraukite visas aktyvias sesijas. Vien naujas slaptažodis jų ne visada nutraukia. {#credential-rotation-07}
- [ ] Pašalinkite nepažįstamus MFA būdus, saugumo raktus, atkūrimo telefonus ir el. pašto adresus. {#credential-rotation-08}
- [ ] Ištrinkite programų slaptažodžius (app passwords). Microsoft 365 jie lieka galioti ir pakeitus slaptažodį. {#credential-rotation-09}
- [ ] Patikrinkite, ar neatsirado naujų naudotojų ir administratoriaus teisių. {#credential-rotation-10}

Microsoft Entra: [entra.microsoft.com](https://entra.microsoft.com) → **Entra ID → Users** → naudotojas → **Authentication methods** → **Reset password**, **Require re-register MFA**, **Revoke sessions**. Užblokuoti prisijungimą: **Account status → Edit**, nuimkite **Account enabled**. Jau išduotas prieigos raktas dar gali veikti iki 1 valandos.

Jei paskyros sinchronizuojamos su vietiniu Active Directory, slaptažodį pakeiskite ten, du kartus.

**Windows (PowerShell)** · KEIČIA BŪSENĄ

```powershell
Install-Module Microsoft.Graph.Users.Actions -Scope CurrentUser
Connect-MgGraph -Scopes User.RevokeSessions.All
Revoke-MgUserSignInSession -UserId USER_EMAIL
```

Google Workspace: **Admin console → Directory → Users** → naudotojas → **Security**: pakeiskite slaptažodį, **Sign-in cookies → Reset**, atšaukite **Application-specific passwords**, pašalinkite nepažįstamas **Connected applications** ir **Passkeys & security keys**, patikrinkite **Recovery information**. Jei prie Google jungiatės per kitą teikėją (SSO), pirma nutraukite sesiją ten. Gmail sesijos gali baigtis tik per valandą.

## 2. VPN ir nuotolinė prieiga

Kodėl antra: tai tiesios durys į jūsų tinklą. Kol jos atviros, įsilaužėlis gali matyti, kaip keičiate visa kita.

- [ ] Pakeiskite VPN slaptažodžius, įjunkite MFA, išjunkite nenaudojamas paskyras. {#credential-rotation-11}
- [ ] Atšaukite VPN sertifikatus, pakeiskite bendrus raktus. Nutraukite aktyvias VPN sesijas. {#credential-rotation-12}
- [ ] Patikrinkite nuotolinio valdymo įrankius (RDP, TeamViewer, AnyDesk ir pan.): nepažįstamus pašalinkite, slaptažodžius pakeiskite. {#credential-rotation-13}

**Linux (WireGuard)** · tik skaito

```bash
sudo wg show
```

Pašalinkite nepažįstamą mazgą (peer). Ištrinkite jį ir iš konfigūracijos failo, kitaip po perkrovimo jis sugrįš.

**Linux (WireGuard)** · KEIČIA BŪSENĄ

```bash
sudo wg set wg0 peer PEER_PUBLIC_KEY remove
```

## 3. SSH raktai

Kodėl: jie atveria serverius, patys nenustoja galioti ir veikia net pakeitus slaptažodį.

- [ ] Peržiūrėkite leidžiamus raktus kiekviename serveryje ir kiekvienam naudotojui, taip pat root. Nepažįstamus pašalinkite. {#credential-rotation-14}
- [ ] Naujus raktus sukurkite švariame įrenginyje, įdėkite juos, išbandykite prisijungimą, tik tada pašalinkite senus. {#credential-rotation-15}
- [ ] Patikrinkite raktus GitHub, GitLab ir prieglobos valdymo skyduose, įskaitant diegimo raktus (deploy keys). {#credential-rotation-16}

**Linux** · tik skaito

```bash
sudo find /root /home -name 'authorized_keys*' -type f
sudo ssh-keygen -lf /root/.ssh/authorized_keys
```

**macOS** · tik skaito

```bash
ssh-keygen -lf ~/.ssh/authorized_keys
```

Windows serveriuose patikrinkite `C:\Users\USER_NAME\.ssh\authorized_keys`, o administratorių raktams šį failą:

**Windows (PowerShell)** · tik skaito

```powershell
Get-Content $env:ProgramData\ssh\administrators_authorized_keys
```

**GitHub CLI** · tik skaito

```bash
gh repo deploy-key list --repo OWNER/REPO
```

Naujas raktas (sukuria failus švaraus įrenginio `.ssh` aplanke; nustatykite slaptafrazę):

**Linux, macOS, Windows** · KEIČIA BŪSENĄ

```bash
ssh-keygen -t ed25519 -a 100 -C "KEY_OWNER"
```

## 4. API raktai ir prieigos raktai (tokens)

Kodėl: jie veikia be slaptažodžio ir MFA ir dažnai atsiduria kode ar failuose.

- [ ] Pradėkite nuo tų, kurie valdo pinigus ar infrastruktūrą: mokėjimai, debesija, domenai ir DNS, laiškų siuntimas. Plačiau: [debesija ir SaaS](cloud-saas). {#credential-rotation-17}
- [ ] Įprastai: sukurkite naują raktą, įdiekite, seną išjunkite. Jei raktu jau piktnaudžiaujama, išjunkite iškart ir susitaikykite su trikdžiu. {#credential-rotation-18}
- [ ] Peržiūrėkite, kam senas raktas buvo naudotas, ir pakeiskite webhook parašo paslaptis. {#credential-rotation-19}

## 5. CI/CD paslaptys

Kodėl po API raktų: diegimo grandinė (pipeline) saugo tuos raktus ir gali diegti į jūsų serverius. Naujas reikšmes įrašykite, kai nauji raktai jau sukurti.

- [ ] Sustabdykite automatinį diegimą. Patikrinkite, ar nėra nepažįstamų pakeitimų grandinės failuose, paleidimuose ir vykdytojuose (runners). {#credential-rotation-20}
- [ ] Pakeiskite visas grandinės paslaptis: saugyklos, aplinkos ir organizacijos lygiu. {#credential-rotation-21}

**GitHub CLI** · tik skaito

```bash
gh secret list --repo OWNER/REPO
gh secret list --repo OWNER/REPO --env ENV_NAME
gh secret list --org ORG_NAME
```

Komanda paprašys naujos reikšmės:

**GitHub CLI** · KEIČIA BŪSENĄ

```bash
gh secret set SECRET_NAME --repo OWNER/REPO
```

## 6. Duomenų bazių slaptažodžiai

Kodėl paskiausiai: duomenų bazė dažniausiai pasiekiama tik iš vidaus, kurį jau uždarėte, o pakeitus jos slaptažodį sustoja programa. **Išimtis:** jei duomenų bazė pasiekiama iš interneto ar duomenys jau vagiami, darykite tai pirmiausia.

- [ ] Uždarykite prieigą prie duomenų bazės iš interneto. {#credential-rotation-22}
- [ ] Pakeiskite administratoriaus ir programų slaptažodžius, atnaujinkite programos nustatymus. {#credential-rotation-23}
- [ ] Patikrinkite, ar nėra nepažįstamų duomenų bazės naudotojų. {#credential-rotation-24}
- [ ] Perkraukite programą ir ryšius: slaptažodis tikrinamas jungiantis, todėl atviri ryšiai gali likti. {#credential-rotation-25}

**PostgreSQL** · tik skaito

```bash
psql -U ADMIN_USER -c '\du'
```

`\password` įveskite interaktyvioje `psql` sesijoje: slaptažodis nepateks į istoriją ar serverio žurnalą.

**PostgreSQL** · KEIČIA BŪSENĄ

```sql
\password USER_NAME
```

**MySQL** · tik skaito

```sql
SELECT user, host FROM mysql.user;
```

MySQL pats sugeneruoja slaptažodį ir parodo jį vieną kartą:

**MySQL** · KEIČIA BŪSENĄ

```sql
ALTER USER 'USER_NAME'@'HOST_NAME' IDENTIFIED BY RANDOM PASSWORD;
```

## Po to

- [ ] Po paros dar kartą peržiūrėkite prisijungimų ir audito žurnalus: seni slaptažodžiai ir raktai neturi veikti, naujų neturi atsirasti. {#credential-rotation-26}
