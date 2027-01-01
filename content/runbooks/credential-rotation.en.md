---
id: credential-rotation
title: Changing passwords and keys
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

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Change them in this order: first what can reset everything else, last what only works from inside. If the attacker is still inside a server, [isolate](isolate) it first, or they will read the new passwords too.

## Before you start

- [ ] Work from a clean device the incident did not touch, for example over your phone's hotspot. {#credential-rotation-01}
- [ ] Save the logs first: [how to preserve logs](preserve-logs-memory). Some sign-in logs are kept for only 7 days. {#credential-rotation-02}
- [ ] Write a list: which password or key, whose, where it is used, when it was changed. Record it in the [incident log](incident-log). {#credential-rotation-03}
- [ ] Do not send new passwords through a mailbox or chat that may be compromised. Say them by phone or in person. {#credential-rotation-04}

## 1. Identity provider: Microsoft Entra or Google Workspace

Why first: it opens email, files and single sign-on to other systems. Whoever controls it can reset other passwords.

- [ ] Check that you still have an emergency (break-glass) admin account and that nobody else has used it. Keep at least two such cloud-only accounts. {#credential-rotation-05}
- [ ] Change administrator passwords first, then those of affected users. {#credential-rotation-06}
- [ ] Revoke all sessions. A new password alone does not always end them. {#credential-rotation-07}
- [ ] Remove MFA methods, security keys and recovery phones or emails you do not recognise. {#credential-rotation-08}
- [ ] Delete app passwords. In Microsoft 365 a password reset does not revoke them. {#credential-rotation-09}
- [ ] Check for new users and new admin roles. {#credential-rotation-10}

Microsoft Entra: [entra.microsoft.com](https://entra.microsoft.com) → **Entra ID → Users** → user → **Authentication methods** → **Reset password**, **Require re-register MFA**, **Revoke sessions**. To block sign-in: **Account status → Edit**, clear **Account enabled**. An already issued access token can keep working for up to 1 hour.

If accounts sync from on-premises Active Directory, reset the password there, twice.

**Windows (PowerShell)** · CHANGES STATE

```powershell
Install-Module Microsoft.Graph.Users.Actions -Scope CurrentUser
Connect-MgGraph -Scopes User.RevokeSessions.All
Revoke-MgUserSignInSession -UserId USER_EMAIL
```

Google Workspace: **Admin console → Directory → Users** → user → **Security**: reset the password, **Sign-in cookies → Reset**, revoke **Application-specific passwords**, remove unknown **Connected applications** and **Passkeys & security keys**, check **Recovery information**. If you sign in to Google through another provider (SSO), end the session there first. Gmail sessions can take up to an hour to end.

## 2. VPN and remote access

Why second: it is a direct door into your network. While it is open, the attacker can watch you change everything else.

- [ ] Change VPN passwords, turn on MFA, disable unused accounts. {#credential-rotation-11}
- [ ] Revoke VPN certificates and change shared keys. End active VPN sessions. {#credential-rotation-12}
- [ ] Check remote access tools (RDP, TeamViewer, AnyDesk and the like): remove unknown ones, change passwords. {#credential-rotation-13}

**Linux (WireGuard)** · read-only

```bash
sudo wg show
```

Remove a peer you do not recognise. Also delete it from the configuration file, or it comes back after a restart.

**Linux (WireGuard)** · CHANGES STATE

```bash
sudo wg set wg0 peer PEER_PUBLIC_KEY remove
```

## 3. SSH keys

Why: they open servers, do not expire by themselves and keep working after a password change.

- [ ] Review authorised keys on every server for every user, including root. Remove unknown ones. {#credential-rotation-14}
- [ ] Create new keys on a clean device, add them, test sign-in, then remove the old ones. {#credential-rotation-15}
- [ ] Check keys in GitHub, GitLab and hosting panels, including deploy keys. {#credential-rotation-16}

**Linux** · read-only

```bash
sudo find /root /home -name 'authorized_keys*' -type f
sudo ssh-keygen -lf /root/.ssh/authorized_keys
```

**macOS** · read-only

```bash
ssh-keygen -lf ~/.ssh/authorized_keys
```

On Windows servers check `C:\Users\USER_NAME\.ssh\authorized_keys` and, for administrators, this file:

**Windows (PowerShell)** · read-only

```powershell
Get-Content $env:ProgramData\ssh\administrators_authorized_keys
```

**GitHub CLI** · read-only

```bash
gh repo deploy-key list --repo OWNER/REPO
```

A new key (writes files into your clean device's `.ssh` folder; set a passphrase):

**Linux, macOS, Windows** · CHANGES STATE

```bash
ssh-keygen -t ed25519 -a 100 -C "KEY_OWNER"
```

## 4. API keys and access tokens

Why: they work without a password or MFA and often end up in code or files.

- [ ] Start with the ones that move money or control infrastructure: payments, cloud, domains and DNS, email sending. Details: [cloud and SaaS](cloud-saas). {#credential-rotation-17}
- [ ] Normally: create a new key, deploy it, disable the old one. If the key is already being abused, disable it at once and accept the outage. {#credential-rotation-18}
- [ ] Review what the old key was used for, and change webhook signing secrets. {#credential-rotation-19}

## 5. CI/CD secrets

Why after API keys: the pipeline holds those keys and can deploy to your servers. Put in the new values once the new keys exist.

- [ ] Pause automatic deployments. Check for unfamiliar changes in pipeline files, runs and runners. {#credential-rotation-20}
- [ ] Replace every secret in the pipeline at repository, environment and organisation level. {#credential-rotation-21}

**GitHub CLI** · read-only

```bash
gh secret list --repo OWNER/REPO
gh secret list --repo OWNER/REPO --env ENV_NAME
gh secret list --org ORG_NAME
```

The command asks for the new value:

**GitHub CLI** · CHANGES STATE

```bash
gh secret set SECRET_NAME --repo OWNER/REPO
```

## 6. Database passwords

Why last: a database is usually reachable only from inside, which you have now closed, and changing its password stops the application. **Exception:** if the database is reachable from the internet or data is already being taken, do this first.

- [ ] Close access to the database from the internet. {#credential-rotation-22}
- [ ] Change administrator and application passwords, update the application settings. {#credential-rotation-23}
- [ ] Look for unknown database users. {#credential-rotation-24}
- [ ] Restart the application and the connections: a password is checked at sign-in, so open connections can stay open. {#credential-rotation-25}

**PostgreSQL** · read-only

```bash
psql -U ADMIN_USER -c '\du'
```

Type `\password` in an interactive `psql` session: the password does not end up in history or the server log.

**PostgreSQL** · CHANGES STATE

```sql
\password USER_NAME
```

**MySQL** · read-only

```sql
SELECT user, host FROM mysql.user;
```

MySQL generates the password and shows it once:

**MySQL** · CHANGES STATE

```sql
ALTER USER 'USER_NAME'@'HOST_NAME' IDENTIFIED BY RANDOM PASSWORD;
```

## Afterwards

- [ ] After a day, check the sign-in and audit logs again: old passwords and keys must no longer work and no new ones should have appeared. {#credential-rotation-26}
