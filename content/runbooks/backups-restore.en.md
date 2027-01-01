---
id: backups-restore
title: Backups and restore
last_reviewed: 2027-01-01
sources:
  - https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks
  - https://www.ncsc.gov.uk/collection/ransomware-resistant-backups
  - https://man7.org/linux/man-pages/man1/sha256sum.1.html
  - https://perldoc.perl.org/shasum
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - https://man7.org/linux/man-pages/man1/tar.1.html
  - https://www.postgresql.org/docs/current/app-pgrestore.html
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wbadmin-get-versions
  - https://docs.clamav.net/manual/Usage/Scanning.html
  - https://learn.microsoft.com/en-us/powershell/module/defender/start-mpscan
---

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

A backup helps only if it is clean and complete. Check first, then restore: rushing can destroy your last good copy.

## Protect the backups

- [ ] Disconnect backup disks and NAS from the affected network. Connect them only to known clean devices ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-01}
- [ ] Pause backup jobs and automatic deletion of old versions, so infected data does not replace good copies. {#backups-restore-02}
- [ ] From a clean device, change the passwords of the backup system and cloud account. Check that nobody deleted backups or added users. Attackers often target backups ([NCSC](https://www.ncsc.gov.uk/collection/ransomware-resistant-backups)). {#backups-restore-03}
- [ ] Never restore over your only copy or over affected disks: you still need them as evidence and fallback. {#backups-restore-04}

## Verify

- [ ] List the versions you have and pick one from before the first sign of the attack. The attacker may have been inside longer, and malware may be in the backups too ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-05}
- [ ] Check the files are not damaged (checksums, archive listing). {#backups-restore-06}
- [ ] Check everything is there: databases, shared folders, mail, configuration, licences, and the backup encryption key or password. {#backups-restore-07}
- [ ] Do a test restore on a separate clean machine with no connection to the affected network. Open files, start the database. {#backups-restore-08}
- [ ] Scan the restored data with antivirus before it goes back into use ([NCSC](https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks)). {#backups-restore-09}
- [ ] Record in the [decision log](decision-log) which version you chose, who chose it and when. {#backups-restore-10}

## Commands

Replace words in CAPITALS with your own. A checksum only shows the file has not changed since the checksum was made, not that it is clean.

Windows Server Backup versions (run as administrator, E: is the backup disk):

**Windows** · read-only
```powershell
wbadmin get versions -backupTarget:E:
```

Verify checksums (if you saved them in advance):

**Linux** · read-only
```bash
sha256sum -c SHA256SUMS
```

**macOS** · read-only
```bash
shasum -a 256 -c SHA256SUMS
```

**Windows (PowerShell)** · read-only
```powershell
Get-FileHash BACKUP_FILE
```

Does the archive open, and what is in it:

**Linux, macOS** · read-only
```bash
tar -tzf BACKUP_FILE
```

Contents of a PostgreSQL dump (custom or other archive formats only):

**Linux, macOS, Windows** · read-only
```bash
pg_restore --list DUMP_FILE
```

Test restore into a new empty folder, on a clean machine only:

**Linux, macOS** · CHANGES STATE
```bash
mkdir restore-test && tar -xzf BACKUP_FILE -C restore-test
```

Scan restored files. ClamAV does not delete files without `--remove`; Defender may quarantine what it finds.

**Linux, macOS (ClamAV)** · read-only
```bash
clamscan --recursive restore-test
```

**Windows (PowerShell)** · CHANGES STATE
```powershell
Start-MpScan -ScanType CustomScan -ScanPath E:\restore-test
```

## Restore order

This is a recommended order. Adapt it to your business and decide now what matters most.

- [ ] A clean network and a clean administrator computer. Everything else is restored through them. {#backups-restore-11}
- [ ] Accounts and sign-in (Active Directory, Entra, Google) with new passwords. Every other system trusts them ([rotation order](credential-rotation)). {#backups-restore-12}
- [ ] Firewall, VPN and [DNS](dns-domain). They control who can reach restored systems. {#backups-restore-13}
- [ ] Logging and security software. Without them you will not see the attacker come back. {#backups-restore-14}
- [ ] Backup and virtualisation servers. The rest of the restore depends on them. {#backups-restore-15}
- [ ] Databases. Applications depend on them. {#backups-restore-16}
- [ ] The applications that earn the money: accounting, orders, production. {#backups-restore-17}
- [ ] Shared folders and your own mail server (move mail up if you cannot communicate without it). {#backups-restore-18}
- [ ] Staff computers: reinstall them rather than trying to clean them. {#backups-restore-19}
- [ ] Reconnect one system at a time and watch it. Once all is working, take a new backup and keep one copy offline. {#backups-restore-20}
