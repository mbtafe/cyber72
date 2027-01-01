---
id: cloud-saas
title: Debesijos ir SaaS paskyros
last_reviewed: 2027-01-01
sources:
  - https://docs.aws.amazon.com/awssupport/latest/user/arc-recover-account.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html
  - https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-cli.html
  - https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html
  - https://learn.microsoft.com/en-us/cli/azure/role/assignment
  - https://learn.microsoft.com/en-us/cli/azure/ad/app/credential
  - https://learn.microsoft.com/en-us/cli/azure/monitor/activity-log
  - https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log
  - https://docs.cloud.google.com/docs/security/compromised-credentials
  - https://docs.cloud.google.com/sdk/gcloud/reference/projects/get-iam-policy
  - https://docs.cloud.google.com/sdk/gcloud/reference/iam/service-accounts/list
  - https://docs.cloud.google.com/sdk/gcloud/reference/iam/service-accounts/keys/list
  - https://docs.cloud.google.com/sdk/gcloud/reference/iam/service-accounts/disable
  - https://docs.cloud.google.com/iam/docs/keys-disable-enable
  - https://docs.cloud.google.com/sdk/gcloud/reference/logging/read
  - https://docs.cloud.google.com/logging/quotas
  - https://developers.cloudflare.com/fundamentals/account/account-security/secure-a-compromised-account/
  - https://developers.cloudflare.com/fundamentals/account/account-security/review-audit-logs/
  - https://developers.cloudflare.com/fundamentals/manage-members/manage/
  - https://www.hostinger.com/support/1583390-what-to-do-if-your-account-or-site-has-been-hacked
  - https://www.hostinger.com/support/7161064-what-to-do-if-your-vps-has-been-hacked
  - https://docs.hostinger.com/account/security
  - https://www.hostinger.com/support/1583777-how-to-share-access-to-your-account-at-hostinger/
  - https://docs.stripe.com/keys
  - https://support.stripe.com/questions/protecting-against-compromised-api-keys
  - https://docs.stripe.com/webhooks
  - https://docs.stripe.com/api/events
  - https://docs.stripe.com/get-started/account/teams
  - https://docs.github.com/en/apps/using-github-apps/reviewing-and-revoking-authorization-of-github-apps
  - https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps
  - https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-security-log
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
  - https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data
  - https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions
  - https://docs.aws.amazon.com/cli/latest/reference/iam/list-users.html
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Kiekvienai paslaugai ta pati tvarka: apsaugokite pagrindinę paskyrą, nutraukite sesijas ir raktus, išsaugokite žurnalus, raskite, ką sukūrė įsilaužėlis. Įtartinų serverių ar duomenų netrinkite iškart: [izoliuokite](isolate) juos ir [išsaugokite įrodymus](preserve-logs-memory).

## Tai darykite kiekvienoje paslaugoje

- [ ] Švariu įrenginiu pakeiskite savininko (root) slaptažodį ir įjunkite MFA. {#cloud-saas-01}
- [ ] Pašalinkite nepažįstamus naudotojus, raktus ir sesijas. Tvarka: [slaptažodžiai ir raktai](credential-rotation). {#cloud-saas-02}
- [ ] Eksportuokite veiksmų (audito) žurnalą. {#cloud-saas-03}
- [ ] Patikrinkite sąskaitas už paslaugas, naujus serverius, naudotojus, webhook adresus ir išmokų sąskaitas. {#cloud-saas-04}
- [ ] Negalite prisijungti ar auga mokesčiai? Kreipkitės į teikėjo pagalbą ir užsirašykite užklausos numerį. {#cloud-saas-05}

## AWS

- [ ] Pakeiskite root slaptažodį, nustatykite MFA, ištrinkite ne jūsų sukurtus ar nereikalingus root prieigos raktus. {#cloud-saas-06}
- [ ] Įtartinus prieigos raktus padarykite neaktyvius (Inactive), o ne ištrinkite. {#cloud-saas-07}
- [ ] Nutraukite rolių sesijas: **IAM → Roles** → rolė → **Revoke sessions → Revoke active sessions**. Tai atjungs ir teisėtus rolės naudotojus. {#cloud-saas-08}
- [ ] Patikrinkite CloudTrail ir išteklius visuose regionuose. CloudTrail paieška apima paskutines 90 dienų, po vieną regioną. {#cloud-saas-09}

**AWS CLI** · tik skaito

```bash
aws sts get-caller-identity
aws iam list-users
aws iam list-access-keys --user-name USER_NAME
aws iam get-access-key-last-used --access-key-id KEY_ID
aws cloudtrail lookup-events --region REGION_NAME --lookup-attributes AttributeKey=ReadOnly,AttributeValue=false --max-items 50
```

**AWS CLI** · KEIČIA BŪSENĄ

```bash
aws iam update-access-key --user-name USER_NAME --access-key-id KEY_ID --status Inactive
```

## Azure

- [ ] Pirma apsaugokite Entra paskyras: [slaptažodžiai ir raktai](credential-rotation). {#cloud-saas-10}
- [ ] Patikrinkite rolių priskyrimus ir programų (app registrations) paslaptis. {#cloud-saas-11}
- [ ] Eksportuokite Activity Log: jis saugomas 90 dienų. {#cloud-saas-12}

**Azure CLI** · tik skaito

```bash
az role assignment list --all --output table
az ad app credential list --id APP_ID
az monitor activity-log list --offset 30d --max-events 1000 --output table
```

**Azure CLI** · KEIČIA BŪSENĄ

```bash
az role assignment delete --assignee PRINCIPAL_ID --role "ROLE_NAME" --scope SCOPE_ID
az ad app credential delete --id APP_ID --key-id KEY_ID
```

## Google Cloud

- [ ] Patikrinkite projekto teises, paslaugų paskyras (service accounts) ir jų raktus. {#cloud-saas-13}
- [ ] Išjungus raktą, jau išduoti trumpalaikiai prieigos raktai neatšaukiami. Tam išjunkite paslaugos paskyrą (ją naudojanti programa sustos). {#cloud-saas-14}
- [ ] API raktus keiskite skiltyje **Credentials → Rotate key**, OAuth klientų paslaptis atnaujinkite. {#cloud-saas-15}
- [ ] Eksportuokite žurnalus. Projekto `_Default` saugykloje jie laikomi 30 dienų, jei nekeista. {#cloud-saas-16}

**gcloud** · tik skaito

```bash
gcloud projects get-iam-policy PROJECT_ID
gcloud iam service-accounts list --project PROJECT_ID
gcloud iam service-accounts keys list --iam-account=SA_EMAIL --managed-by=user
gcloud logging read 'logName:cloudaudit.googleapis.com%2Factivity' --project=PROJECT_ID --freshness=30d --limit=500
```

**gcloud** · KEIČIA BŪSENĄ

```bash
gcloud iam service-accounts keys disable KEY_ID --iam-account=SA_EMAIL --project=PROJECT_ID
gcloud iam service-accounts disable SA_EMAIL --project=PROJECT_ID
```

## Cloudflare

- [ ] Pakeiskite slaptažodį, nutraukite kitas sesijas (**My Profile → Sessions**), įjunkite 2FA. {#cloud-saas-17}
- [ ] Pakeiskite Global API Key. Nepažįstamus API tokens ištrinkite, savus atnaujinkite mygtuku **Roll** (teisės lieka tos pačios). {#cloud-saas-18}
- [ ] Pašalinkite nepažįstamus narius (**Members**). {#cloud-saas-19}
- [ ] **Audit Logs** skiltyje ieškokite pakeitimų ir juos eksportuokite (**Download CSV**). Patikrinkite DNS įrašus, peradresavimo taisykles, Workers ir el. pašto persiuntimą. {#cloud-saas-20}

## Hostinger

- [ ] **Profile → Account information → Change password**. Įjunkite 2FA: **Profile → Security**. Pakeiskite ir prisijungimo pašto slaptažodį. {#cloud-saas-21}
- [ ] **Profile → Account activity**: peržiūrėkite įrenginius, nepažįstamus atjunkite. **Account Sharing**: pašalinkite svetimą prieigą. {#cloud-saas-22}
- [ ] Nepažįstamus API tokens ištrinkite puslapyje [hpanel.hostinger.com/api](https://hpanel.hostinger.com/api). {#cloud-saas-23}
- [ ] Pakeiskite FTP, duomenų bazės ir pašto dėžučių slaptažodžius. Atkurkite iš švarios kopijos. Praneškite Hostinger pagalbai. {#cloud-saas-24}
- [ ] VPS: pirma atjunkite nuo tinklo, tada tirkite. Žr. [interneto serveris](web-server). {#cloud-saas-25}

## Stripe ir kiti mokėjimai

- [ ] Dashboard → **API keys** → **⋯ → Rotate key**. Jei raktu piktnaudžiaujama, senojo galiojimą nustatykite **Now**. {#cloud-saas-26}
- [ ] Patikrinkite išmokų banko sąskaitą, išmokas, grąžinimus, prijungtas paskyras. Nepažįstamas sustabdykite ar atmeskite. {#cloud-saas-27}
- [ ] Skiltyje [Team](https://dashboard.stripe.com/settings/team) pašalinkite nepažįstamus žmones. Peržiūrėkite [Security history](https://dashboard.stripe.com/settings/security_history) (180 dienų). {#cloud-saas-28}
- [ ] Praneškite Stripe pagalbai ir savo bankui. Įvykiai per API pasiekiami tik 30 dienų, todėl išsaugokite juos dabar. {#cloud-saas-29}
- [ ] Kiti mokėjimų teikėjai: tie patys žingsniai, paskambinkite jų pagalbai. {#cloud-saas-30}

**Stripe CLI** · tik skaito

```bash
stripe webhook_endpoints list --live
stripe events list --live --limit 100
```

## Webhooks

- [ ] Kiekvienoje paslaugoje patikrinkite, kur siunčiami webhook pranešimai. Nepažįstamus adresus nufotografuokite ir ištrinkite. {#cloud-saas-31}
- [ ] Pakeiskite parašo paslaptis (signing secrets). Stripe: **Webhooks** → adresas → **⋯ → Roll secret**, senąją panaikinkite iškart. {#cloud-saas-32}
- [ ] Patikrinkite, ar jūsų kodas tikrina kiekvieno webhook parašą. {#cloud-saas-33}

## Prijungtos programos (OAuth) ir GitHub

- [ ] Google Workspace: **Security → Access and data control → API controls → Manage App Access**, nepažįstamas programas užblokuokite. {#cloud-saas-34}
- [ ] Microsoft: **Entra ID → Enterprise apps** → programa → **Permissions**. Portale atšaukiami tik administratoriaus sutikimai, naudotojų sutikimai – per PowerShell ar Graph. {#cloud-saas-35}
- [ ] GitHub: **Settings → Applications** → **Authorized OAuth Apps** ir **Authorized GitHub Apps** → **Revoke**. {#cloud-saas-36}
- [ ] GitHub žurnalai: asmeninis **Security log** (90 dienų), organizacijos **Audit log** (180 dienų). {#cloud-saas-37}
