---
id: supply-chain
title: Compromised supplier or software (supply chain)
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

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Your supplier, IT provider, a software update or a code package you use was compromised. Until you know otherwise, treat everything it could reach as affected.

## Find out

- [ ] Contact the supplier on a number you already have (not one from a new message). Ask what happened, since when, which versions, what signs to look for. {#supply-chain-01}
- [ ] List what the supplier or software can reach: accounts, VPN, remote management tools, API keys, data. {#supply-chain-02}
- [ ] Check the contract: how fast the supplier must tell you and what logs it must provide. Ask for them in writing. {#supply-chain-03}

## Cut access

- [ ] Disable (do not delete) the supplier's accounts, VPN, remote access, API keys and OAuth apps until it is clear ([cloud services](cloud-saas)). Keep disabled any provider account no longer needed ([CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a)). {#supply-chain-04}
- [ ] When you give an IT provider access again, require multi-factor authentication and monitor its sign-ins ([CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a)). {#supply-chain-05}
- [ ] Bad software update? Stop automatic updates and [isolate](isolate) the machines that have it. Remove it only after preserving evidence. {#supply-chain-06}

Who has administrator rights (macOS: System Settings → Users & Groups):

**Windows (PowerShell)** · read-only
```powershell
Get-LocalGroupMember -Group "Administrators"
```

**Linux** · read-only
```bash
getent group sudo wheel
```

Disable a supplier's local account (it stays, but cannot sign in). Needs administrator rights:

**Windows (PowerShell)** · CHANGES STATE
```powershell
Disable-LocalUser -Name "USER_NAME"
```

**Linux** · CHANGES STATE
```bash
sudo usermod --lock --expiredate 1 USER_NAME
```

## Code packages and CI/CD

This part applies if you have a developer or your own code. Run the commands in the project folder.

- [ ] Search the dependency lock files for the bad package and version. {#supply-chain-07}

**Linux, macOS (npm)** · read-only
```bash
npm ls PACKAGE_NAME --all --package-lock-only
grep -n -F 'node_modules/PACKAGE_NAME' package-lock.json
```

**Windows (PowerShell, npm)** · read-only
```powershell
Select-String -Path package-lock.json -SimpleMatch -Pattern 'node_modules/PACKAGE_NAME'
```

**Linux, macOS (Python)** · read-only
```bash
python3 -m pip show PACKAGE_NAME
```

- [ ] If the bad version was installed or run on a computer or CI runner, treat every password and key there as exposed: [change them](credential-rotation) and rebuild the environment. {#supply-chain-08}
- [ ] Reinstall from a clean lock file with [install scripts off](https://docs.npmjs.com/cli/v11/using-npm/config/). `npm ci` [deletes `node_modules`](https://docs.npmjs.com/cli/v11/commands/npm-ci/), so copy it first if you need it as evidence. {#supply-chain-09}

**Linux, macOS, Windows (npm)** · CHANGES STATE
```bash
npm ci --ignore-scripts
```

- [ ] Verify [package signatures](https://docs.npmjs.com/verifying-registry-signatures/). This shows a package is what the registry published, not that it is safe. {#supply-chain-10}

**Linux, macOS, Windows (npm)** · read-only
```bash
npm audit signatures
```

- [ ] GitHub Actions: find the third-party actions you use, check what ran, disable a suspicious workflow. [Pin actions to a full commit SHA](https://docs.github.com/en/actions/reference/security/secure-use). {#supply-chain-11}

**Linux, macOS** · read-only
```bash
grep -rn 'uses:' .github/workflows
```

**GitHub CLI** · read-only
```bash
gh run list --repo OWNER/REPO --limit 50
```

**GitHub CLI** · CHANGES STATE
```bash
gh workflow disable WORKFLOW --repo OWNER/REPO
```

- [ ] Do you publish npm packages? Check for versions you did not release and [revoke tokens](https://docs.npmjs.com/cli/v11/commands/npm-token/). {#supply-chain-12}

**npm** · read-only
```bash
npm token list
```

**npm** · CHANGES STATE
```bash
npm token revoke TOKEN_ID
```

## Tell others

- [ ] If your customers could be affected through you, warn them and check [who to notify and by when](legal-overview). {#supply-chain-13}
