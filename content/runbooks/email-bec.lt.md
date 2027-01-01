---
id: email-bec
title: Įsilaužimas į įmonės el. paštą
last_reviewed: 2027-01-01
sources:
  - https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account
  - https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
  - https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions
  - https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins
  - https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention
  - https://learn.microsoft.com/en-us/purview/audit-search
  - https://learn.microsoft.com/en-us/purview/audit-log-retention-policies
  - https://learn.microsoft.com/en-us/powershell/exchange/connect-to-exchange-online-powershell
  - https://learn.microsoft.com/en-us/powershell/module/exchange/search-unifiedauditlog
  - https://learn.microsoft.com/en-us/powershell/module/exchange/disable-inboxrule
  - https://learn.microsoft.com/en-us/powershell/module/exchange/set-mailbox
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-csv
  - https://knowledge.workspace.google.com/admin/support/troubleshooting/identify-and-secure-compromised-accounts
  - https://knowledge.workspace.google.com/admin/security/manage-a-users-security-settings
  - https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times
  - https://knowledge.workspace.google.com/admin/reports/about-the-audit-and-investigation-tool
  - https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data
  - https://support.google.com/mail/answer/7036019
  - https://support.microsoft.com/outlook/mail/turn-automatic-forwarding-on-or-off-in-outlook
  - https://support.microsoft.com/en-us/office/use-inbox-rules-in-outlook-on-the-web-8400435c-f14e-4272-9004-1548bb1848f2
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Kažkas skaito ar siunčia laiškus iš jūsų pašto, arba pinigai nukeliavo ne į tą sąskaitą. Pirma pinigai, tada paskyra.

## Pinigai: dabar

- [ ] Pervedėte pinigus ar tiekėjo sąskaita „pasikeitė“? Skambinkite bankui oficialiu numeriu ir prašykite sustabdyti ar atšaukti mokėjimą. Plačiau: [bankas ir draudikas](legal-insurer-bank), [kontaktai](contacts). {#email-bec-01}
- [ ] Sustabdykite laukiančius mokėjimus. Kiekvieną neseną rekvizitų pakeitimą patikrinkite telefonu anksčiau turėtu numeriu, ne tuo, kuris nurodytas laiške. {#email-bec-02}
- [ ] Praneškite [policijai](legal-police). Jei turite kibernetinį draudimą, praneškite draudikui. {#email-bec-03}

## Užrakinkite paskyrą

Dirbkite švariu įrenginiu. Netrinkite nei paskyros, nei laiškų: tai įrodymai.

- [ ] Užblokuokite prisijungimą arba pakeiskite slaptažodį ir nutraukite visas sesijas. {#email-bec-04}
- [ ] Pašalinkite nepažįstamus MFA būdus ir programų slaptažodžius, įjunkite MFA. {#email-bec-05}
- [ ] Patikrinkite, ar naudotojas turėjo administratoriaus teises. Jei taip, tikrinkite pakeitimus visoje sistemoje. {#email-bec-06}
- [ ] Pakeiskite slaptažodžius, kuriuos galima atkurti per šį paštą: [slaptažodžiai ir raktai](credential-rotation). {#email-bec-07}

Microsoft 365: [entra.microsoft.com](https://entra.microsoft.com) → **Entra ID → Users** → naudotojas: nuimkite **Account enabled**, tada **Revoke sessions**.

Google Workspace: **Admin console → Directory → Users** → naudotojas: sustabdykite paskyrą (suspend; tai nutraukia prisijungimus ir OAuth prieigą) arba pakeiskite slaptažodį ir **Security → Sign-in cookies → Reset**.

## Raskite, ką paliko įsilaužėlis

Pirma padarykite kiekvieno radinio ekrano nuotrauką, tada šalinkite.

- [ ] Persiuntimas nepažįstamu adresu. {#email-bec-08}
- [ ] Pašto taisyklės, kurios trina, perkelia ar persiunčia laiškus, pavyzdžiui, į RSS, Notes ar Junk aplankus. {#email-bec-09}
- [ ] Nepažįstami įgaliotiniai (delegates), svetimi „Send mail as“ adresai, pakeistas parašas. {#email-bec-10}
- [ ] Programos, kurioms suteikta prieiga prie pašto (OAuth). Nepažįstamas pašalinkite: naujas slaptažodis jų ne visada pašalina. {#email-bec-11}
- [ ] Patikrinkite ir kitas dėžutes, ypač buhalterijos ir vadovų. {#email-bec-12}

Gmail (pats naudotojas): **Settings → See all settings** → **Filters and Blocked Addresses**, **Forwarding and POP/IMAP**, **Accounts and Import** (**Send mail as**, **Grant access to your account**).

Google administratorius: naudotojas → **Security → Connected applications**; visos programos: **Security → Access and data control → API controls → Manage App Access**.

Microsoft 365: Outlook naršyklėje → **Settings → Mail → Forwarding** ir **Rules**. Programos: **Entra ID → Enterprise apps** → programa → **Permissions**.

Prisijunkite prie Exchange Online (kompiuteryje įdiegia modulį ir prijungia jus):

**Windows (PowerShell)** · KEIČIA BŪSENĄ

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser
Connect-ExchangeOnline -UserPrincipalName ADMIN_EMAIL
```

**Windows (PowerShell)** · tik skaito

```powershell
Get-Mailbox -Identity USER_EMAIL | Format-List Forwarding*Address,DeliverTo*
Get-InboxRule -Mailbox USER_EMAIL -IncludeHidden | Format-List
Get-Mailbox -ResultSize Unlimited | Where-Object { $_.ForwardingSmtpAddress } | Format-Table PrimarySmtpAddress,ForwardingSmtpAddress
```

Taisyklės ir persiuntimo išjungimas. Dėmesio: ši komanda pašalina ir kompiuterio Outlook programoje sukurtas taisykles, todėl pirma išsaugokite aukščiau gautą sąrašą.

**Windows (PowerShell)** · KEIČIA BŪSENĄ

```powershell
Disable-InboxRule -Identity "RULE_NAME" -Mailbox USER_EMAIL
Set-Mailbox -Identity USER_EMAIL -ForwardingSmtpAddress $null -ForwardingAddress $null
```

## Išsaugokite žurnalus

- [ ] Eksportuokite žurnalus šiandien. Entra prisijungimų žurnalai: nemokamame plane 7 dienos, su P1/P2 – 30 dienų. {#email-bec-13}
- [ ] Microsoft 365 audito žurnalas: 180 dienų, su E5 licencija pašto ir prisijungimų įrašai – 1 metai. Google Workspace žurnalai: 6 mėnesiai. {#email-bec-14}
- [ ] Ką radote, įrašykite į [įrodymų žurnalą](evidence-log): prisijungimų IP adresus, laiką, kas ir kam buvo išsiųsta. {#email-bec-15}

Microsoft: [purview.microsoft.com](https://purview.microsoft.com) → **Audit** → paieška pagal naudotoją → **Export**. Prisijungimai: **Entra ID → Monitoring & health → Sign-in logs**. Įrašai gali pasirodyti po 60–90 minučių.

Google: **Admin console → Reporting → Audit and investigation** → **User log events**, **Gmail log events**, **OAuth log events** → atsisiųskite.

Eksportas į išorinį diską (sukuria failą). Kartokite tą pačią komandą, kol nebegrąžins naujų įrašų:

**Windows (PowerShell)** · KEIČIA BŪSENĄ

```powershell
Search-UnifiedAuditLog -StartDate (Get-Date).AddDays(-90) -EndDate (Get-Date) -UserIds USER_EMAIL -SessionId bec1 -SessionCommand ReturnLargeSet -ResultSize 5000 | Export-Csv -Path E:\evidence\audit.csv -Append -NoTypeInformation
```

## Įspėkite kitus

- [ ] Paskambinkite klientams ir partneriams, kurie gavo ar galėjo gauti suklastotus laiškus. Paprašykite nemokėti į naujas sąskaitas. Šablonas: [pranešimas klientams ir partneriams](customer-partner-notice). {#email-bec-16}
- [ ] Darbuotojus informuokite ne per įsilaužtą paštą, o kitu kanalu. Šablonas: [pranešimas darbuotojams](staff-notice). {#email-bec-17}
- [ ] Patikrinkite, ar neužregistruotas į jūsų įmonės panašus domenas: [domenas ir DNS](dns-domain). {#email-bec-18}
- [ ] Jei dėžutėje buvo asmens duomenų, pažiūrėkite, [kam ir iki kada pranešti](legal-overview). {#email-bec-19}
