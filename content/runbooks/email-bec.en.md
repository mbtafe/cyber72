---
id: email-bec
title: Business email compromise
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

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Someone is reading or sending from your mailbox, or a payment went to the wrong account. Money first, then the account.

## Money: now

- [ ] Money sent or a supplier's account "changed"? Call your bank on its official number and ask it to stop or recall the payment. Details: [bank and insurer](legal-insurer-bank), [contacts](contacts). {#email-bec-01}
- [ ] Stop pending payments. Check every recent change of bank details by phone, on a number you already had, not one from an email. {#email-bec-02}
- [ ] Report to the [police](legal-police). If you have cyber insurance, tell the insurer. {#email-bec-03}

## Lock the account

Work from a clean device. Do not delete the account or any emails: they are evidence.

- [ ] Block sign-in or change the password, and revoke all sessions. {#email-bec-04}
- [ ] Remove unknown MFA methods and app passwords, turn MFA on. {#email-bec-05}
- [ ] Check whether the user had administrator rights. If so, check changes across the whole system. {#email-bec-06}
- [ ] Change the passwords that can be reset through this mailbox: [passwords and keys](credential-rotation). {#email-bec-07}

Microsoft 365: [entra.microsoft.com](https://entra.microsoft.com) → **Entra ID → Users** → user: clear **Account enabled**, then **Revoke sessions**.

Google Workspace: **Admin console → Directory → Users** → user: suspend the account (this resets sign-in cookies and OAuth access) or change the password and **Security → Sign-in cookies → Reset**.

## Find what the attacker left behind

First screenshot each finding, then remove it.

- [ ] Forwarding to an unknown address. {#email-bec-08}
- [ ] Inbox rules that delete, move or forward mail, for example into RSS, Notes or Junk folders. {#email-bec-09}
- [ ] Unknown delegates, other people's "Send mail as" addresses, a changed signature. {#email-bec-10}
- [ ] Apps that were given access to the mail (OAuth). Remove unknown ones: a new password does not always remove them. {#email-bec-11}
- [ ] Check other mailboxes too, especially finance and management. {#email-bec-12}

Gmail (the user): **Settings → See all settings** → **Filters and Blocked Addresses**, **Forwarding and POP/IMAP**, **Accounts and Import** (**Send mail as**, **Grant access to your account**).

Google admin: user → **Security → Connected applications**; all apps: **Security → Access and data control → API controls → Manage App Access**.

Microsoft 365: Outlook on the web → **Settings → Mail → Forwarding** and **Rules**. Apps: **Entra ID → Enterprise apps** → app → **Permissions**.

Connect to Exchange Online (installs a module on your computer and signs you in):

**Windows (PowerShell)** · CHANGES STATE

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser
Connect-ExchangeOnline -UserPrincipalName ADMIN_EMAIL
```

**Windows (PowerShell)** · read-only

```powershell
Get-Mailbox -Identity USER_EMAIL | Format-List Forwarding*Address,DeliverTo*
Get-InboxRule -Mailbox USER_EMAIL -IncludeHidden | Format-List
Get-Mailbox -ResultSize Unlimited | Where-Object { $_.ForwardingSmtpAddress } | Format-Table PrimarySmtpAddress,ForwardingSmtpAddress
```

Turn off a rule and forwarding. Warning: this command also removes rules made in desktop Outlook, so save the list above first.

**Windows (PowerShell)** · CHANGES STATE

```powershell
Disable-InboxRule -Identity "RULE_NAME" -Mailbox USER_EMAIL
Set-Mailbox -Identity USER_EMAIL -ForwardingSmtpAddress $null -ForwardingAddress $null
```

## Save the logs

- [ ] Export the logs today. Entra sign-in logs: 7 days on the free plan, 30 days with P1/P2. {#email-bec-13}
- [ ] Microsoft 365 audit log: 180 days, with E5 licences 1 year for mail and sign-ins. Google Workspace logs: 6 months. {#email-bec-14}
- [ ] Record what you find in the [evidence log](evidence-log): sign-in IP addresses, times, what was sent and to whom. {#email-bec-15}

Microsoft: [purview.microsoft.com](https://purview.microsoft.com) → **Audit** → search by user → **Export**. Sign-ins: **Entra ID → Monitoring & health → Sign-in logs**. Records can appear 60–90 minutes late.

Google: **Admin console → Reporting → Audit and investigation** → **User log events**, **Gmail log events**, **OAuth log events** → download.

Export to an external drive (writes a file). Repeat the same command until it returns nothing new:

**Windows (PowerShell)** · CHANGES STATE

```powershell
Search-UnifiedAuditLog -StartDate (Get-Date).AddDays(-90) -EndDate (Get-Date) -UserIds USER_EMAIL -SessionId bec1 -SessionCommand ReturnLargeSet -ResultSize 5000 | Export-Csv -Path E:\evidence\audit.csv -Append -NoTypeInformation
```

## Warn others

- [ ] Call customers and partners who got, or may have got, forged emails. Ask them not to pay to new account numbers. Template: [customer and partner notice](customer-partner-notice). {#email-bec-16}
- [ ] Tell staff through a channel other than the hacked mail. Template: [staff notice](staff-notice). {#email-bec-17}
- [ ] Check whether a look-alike domain was registered for your company: [domain and DNS](dns-domain). {#email-bec-18}
- [ ] If the mailbox held personal data, check [who to notify and by when](legal-overview). {#email-bec-19}
