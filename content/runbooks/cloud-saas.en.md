---
id: cloud-saas
title: Cloud and SaaS accounts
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

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

The same order for every service: secure the main account, cut sessions and keys, save the logs, find what the attacker created. Do not delete suspicious servers or data straight away: [isolate](isolate) them and [preserve the evidence](preserve-logs-memory).

## Do this for every service

- [ ] From a clean device change the owner's (root) password and turn on MFA. {#cloud-saas-01}
- [ ] Remove unknown users, keys and sessions. Order: [passwords and keys](credential-rotation). {#cloud-saas-02}
- [ ] Export the activity (audit) log. {#cloud-saas-03}
- [ ] Check bills, new servers, new users, webhooks and payout accounts. {#cloud-saas-04}
- [ ] Cannot sign in, or charges are growing? Contact the provider's support and keep the ticket number. {#cloud-saas-05}

## AWS

- [ ] Change the root password, set up MFA, delete root access keys you did not create or do not need. {#cloud-saas-06}
- [ ] Make suspicious access keys inactive rather than deleting them. {#cloud-saas-07}
- [ ] Revoke role sessions: **IAM → Roles** → role → **Revoke sessions → Revoke active sessions**. This disconnects legitimate users of the role too. {#cloud-saas-08}
- [ ] Check CloudTrail and resources in every region. CloudTrail lookup covers the last 90 days, one region at a time. {#cloud-saas-09}

**AWS CLI** · read-only

```bash
aws sts get-caller-identity
aws iam list-users
aws iam list-access-keys --user-name USER_NAME
aws iam get-access-key-last-used --access-key-id KEY_ID
aws cloudtrail lookup-events --region REGION_NAME --lookup-attributes AttributeKey=ReadOnly,AttributeValue=false --max-items 50
```

**AWS CLI** · CHANGES STATE

```bash
aws iam update-access-key --user-name USER_NAME --access-key-id KEY_ID --status Inactive
```

## Azure

- [ ] Secure Entra accounts first: [passwords and keys](credential-rotation). {#cloud-saas-10}
- [ ] Check role assignments and app (app registration) secrets. {#cloud-saas-11}
- [ ] Export the Activity Log: it is kept for 90 days. {#cloud-saas-12}

**Azure CLI** · read-only

```bash
az role assignment list --all --output table
az ad app credential list --id APP_ID
az monitor activity-log list --offset 30d --max-events 1000 --output table
```

**Azure CLI** · CHANGES STATE

```bash
az role assignment delete --assignee PRINCIPAL_ID --role "ROLE_NAME" --scope SCOPE_ID
az ad app credential delete --id APP_ID --key-id KEY_ID
```

## Google Cloud

- [ ] Check project permissions, service accounts and their keys. {#cloud-saas-13}
- [ ] Disabling a key does not revoke short-lived tokens already issued. To do that, disable the service account (the application using it will stop). {#cloud-saas-14}
- [ ] Rotate API keys under **Credentials → Rotate key**; reset OAuth client secrets. {#cloud-saas-15}
- [ ] Export the logs. The `_Default` bucket in a project keeps them 30 days unless changed. {#cloud-saas-16}

**gcloud** · read-only

```bash
gcloud projects get-iam-policy PROJECT_ID
gcloud iam service-accounts list --project PROJECT_ID
gcloud iam service-accounts keys list --iam-account=SA_EMAIL --managed-by=user
gcloud logging read 'logName:cloudaudit.googleapis.com%2Factivity' --project=PROJECT_ID --freshness=30d --limit=500
```

**gcloud** · CHANGES STATE

```bash
gcloud iam service-accounts keys disable KEY_ID --iam-account=SA_EMAIL --project=PROJECT_ID
gcloud iam service-accounts disable SA_EMAIL --project=PROJECT_ID
```

## Cloudflare

- [ ] Change the password, revoke other sessions (**My Profile → Sessions**), turn on 2FA. {#cloud-saas-17}
- [ ] Change the Global API Key. Delete unknown API tokens; **Roll** your own (rolling keeps the same permissions). {#cloud-saas-18}
- [ ] Remove unknown members (**Members**). {#cloud-saas-19}
- [ ] In **Audit Logs** look for changes and export them (**Download CSV**). Check DNS records, redirect rules, Workers and email forwarding. {#cloud-saas-20}

## Hostinger

- [ ] **Profile → Account information → Change password**. Turn on 2FA under **Profile → Security**. Change your login email password too. {#cloud-saas-21}
- [ ] **Profile → Account activity**: review devices and sign out unknown ones. **Account Sharing**: remove unknown access. {#cloud-saas-22}
- [ ] Delete unknown API tokens at [hpanel.hostinger.com/api](https://hpanel.hostinger.com/api). {#cloud-saas-23}
- [ ] Change FTP, database and mailbox passwords. Restore from a clean backup. Tell Hostinger support. {#cloud-saas-24}
- [ ] VPS: first cut it off the network, then investigate. See [web server](web-server). {#cloud-saas-25}

## Stripe and other payments

- [ ] Dashboard → **API keys** → **⋯ → Rotate key**. If the key is being abused, set expiry to **Now**. {#cloud-saas-26}
- [ ] Check the payout bank account, payouts, refunds, connected accounts. Pause or reject unknown ones. {#cloud-saas-27}
- [ ] Remove unknown people under [Team](https://dashboard.stripe.com/settings/team). Review [Security history](https://dashboard.stripe.com/settings/security_history) (180 days). {#cloud-saas-28}
- [ ] Tell Stripe support and your bank. Events are available through the API for only 30 days, so save them now. {#cloud-saas-29}
- [ ] Other payment providers: the same steps, and call their support. {#cloud-saas-30}

**Stripe CLI** · read-only

```bash
stripe webhook_endpoints list --live
stripe events list --live --limit 100
```

## Webhooks

- [ ] In every service check where webhooks point. Screenshot unknown addresses and delete them. {#cloud-saas-31}
- [ ] Change the signing secrets. In Stripe: **Webhooks** → endpoint → **⋯ → Roll secret**, expire the old one immediately. {#cloud-saas-32}
- [ ] Check that your code verifies every webhook signature. {#cloud-saas-33}

## Connected apps (OAuth) and GitHub

- [ ] Google Workspace: **Security → Access and data control → API controls → Manage App Access**, block unknown apps. {#cloud-saas-34}
- [ ] Microsoft: **Entra ID → Enterprise apps** → app → **Permissions**. The portal revokes only admin consent; user consent is revoked through PowerShell or Graph. {#cloud-saas-35}
- [ ] GitHub: **Settings → Applications** → **Authorized OAuth Apps** and **Authorized GitHub Apps** → **Revoke**. {#cloud-saas-36}
- [ ] GitHub logs: personal **Security log** (90 days), organisation **Audit log** (180 days). {#cloud-saas-37}
