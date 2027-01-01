---
id: preserve-logs-memory
title: Preserve evidence: memory, disks and logs
last_reviewed: 2027-01-01
sources:
  - https://www.rfc-editor.org/rfc/rfc3227
  - https://csrc.nist.gov/pubs/sp/800/86/final
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://github.com/microsoft/avml
  - https://github.com/Velocidex/WinPmem
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/manage-bde-protectors
  - https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/wevtutil
  - https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-ciminstance
  - https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash
  - https://learn.microsoft.com/en-us/cli/azure/snapshot
  - https://docs.aws.amazon.com/cli/latest/reference/ec2/create-snapshot.html
  - https://docs.cloud.google.com/sdk/gcloud/reference/compute/snapshots/create
  - https://man7.org/linux/man-pages/man1/ps.1.html
  - https://man7.org/linux/man-pages/man8/ss.8.html
  - https://man7.org/linux/man-pages/man8/ip.8.html
  - https://man7.org/linux/man-pages/man1/last.1.html
  - https://man7.org/linux/man-pages/man8/lsblk.8.html
  - https://man7.org/linux/man-pages/man1/dd.1.html
  - https://www.freedesktop.org/software/systemd/man/latest/journalctl.html
  - https://man7.org/linux/man-pages/man1/tar.1.html
  - https://man7.org/linux/man-pages/man1/sha256sum.1.html
  - https://developer.apple.com/documentation/os/viewing-log-messages
---

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Evidence disappears fast. Collect the shortest-lived first: memory, disks, logs ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). If the police or your insurer may be involved, consider a [responder](responders) first.

## Before you start

- [ ] Start the [evidence log](evidence-log): who, when, where, what was done. {#preserve-logs-memory-01}
- [ ] Get an empty external drive. Do not write or install anything on the affected disk. {#preserve-logs-memory-02}
- [ ] Run tools from external media. Do not trust the programs on the affected system ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). {#preserve-logs-memory-03}
- [ ] Do not shut down or reboot until memory is collected ([how to isolate](isolate)). {#preserve-logs-memory-04}
- [ ] Compare the device clock with real time and write down the difference. {#preserve-logs-memory-05}

## 1. Running state

These commands write files. Replace `/mnt/evidence`, `E:\evidence` and `/Volumes/EVIDENCE` with a folder on your external drive. Run as administrator.

- [ ] Save processes, network connections and logged-in users. {#preserve-logs-memory-06}

**Linux** · CHANGES STATE
```bash
sudo sh -c 'cd /mnt/evidence || exit 1
date -u > time.txt
ps -eo pid,ppid,user,lstart,args > processes.txt
ss -tunap > connections.txt
ip addr > addresses.txt
ip neigh > neighbours.txt
who > sessions.txt
last -i > logins.txt'
```

If you see `last: not found` (for example on Debian 13), carry on: the other files are saved, and sign-ins are also in the journal (section 5).

**Windows (PowerShell)** · CHANGES STATE
```powershell
(Get-Date).ToUniversalTime() | Out-File E:\evidence\time.txt
Get-CimInstance -ClassName Win32_Process | Select-Object ProcessId,ParentProcessId,CreationDate,CommandLine | Export-Csv E:\evidence\processes.csv -NoTypeInformation
Get-NetTCPConnection | Export-Csv E:\evidence\connections.csv -NoTypeInformation
```

**macOS** · CHANGES STATE
```bash
sudo sh -c 'cd /Volumes/EVIDENCE || exit 1
date -u > time.txt
ps -axo pid,ppid,user,lstart,command > processes.txt
lsof -nP -i > connections.txt
who > sessions.txt
last > logins.txt'
```

## 2. Memory

- [ ] Copy the memory (RAM). The copy can contain passwords, so treat it as secret. {#preserve-logs-memory-07}
- [ ] Virtual machine: if your virtualisation platform can include memory in a snapshot, take one. {#preserve-logs-memory-08}

Linux: [AVML](https://github.com/microsoft/avml) cannot work if kernel lockdown is on. Windows: [WinPmem](https://github.com/Velocidex/WinPmem) loads a driver. Download both on a clean computer, only from these pages.

**Linux** · CHANGES STATE
```bash
cd /mnt/evidence && sudo ./avml acquire memory.lime
```

**Windows (PowerShell)** · CHANGES STATE
```powershell
E:\tools\winpmem_mini_x64.exe E:\evidence\memory.raw
```

> UNVERIFIED: we found no confirmed, simple way to capture the full memory of current Macs. Do not restart; leave it on and call a responder.

## 3. Encryption keys

- [ ] If the disk is encrypted, make sure you have the recovery key before any shutdown. Write it down and keep it safe. {#preserve-logs-memory-09}

**Windows (PowerShell)** · read-only
```powershell
manage-bde -protectors -get C:
```

**macOS** · read-only
```bash
fdesetup status
```

## 4. Disks

- [ ] In the cloud, take a snapshot of every affected disk. It may cost money. {#preserve-logs-memory-10}

A snapshot holds only what is already written to disk ([AWS](https://docs.aws.amazon.com/cli/latest/reference/ec2/create-snapshot.html)), so collect memory first.

**AWS CLI** · CHANGES STATE
```bash
aws ec2 create-snapshot --volume-id VOLUME_ID --description "incident"
```

**Azure CLI** · CHANGES STATE
```bash
az snapshot create --resource-group RESOURCE_GROUP --name SNAPSHOT_NAME --source DISK_ID
```

**gcloud** · CHANGES STATE
```bash
gcloud compute snapshots create SNAPSHOT_NAME --source-disk=DISK_NAME --source-disk-zone=ZONE
```

- [ ] For a physical computer, disk imaging is best left to a responder. If you do it yourself, copy to a larger external drive. {#preserve-logs-memory-11}

An image of a running system can be inconsistent; note that in the evidence log.

**Linux** · read-only
```bash
lsblk -o NAME,SIZE,TYPE,MOUNTPOINT
```

**macOS** · read-only
```bash
diskutil list
```

Warning: swapping `if=` and `of=` destroys the original disk. Check the disk name twice.

**Linux** · CHANGES STATE
```bash
sudo dd if=/dev/SOURCE_DISK of=/mnt/evidence/disk.img bs=4M conv=noerror,sync status=progress
```

## 5. Logs

- [ ] Copy logs now, before old entries are overwritten. Start with those that disappear soonest ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#preserve-logs-memory-12}
- [ ] Export router, firewall and VPN logs from their admin panels. {#preserve-logs-memory-13}
- [ ] Email, Microsoft 365, Google Workspace and cloud: [email attack](email-bec), [cloud and SaaS](cloud-saas). {#preserve-logs-memory-14}

`tar` changes file access times ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227)). If you are making a disk image, make it first.

**Linux** · read-only
```bash
journalctl --list-boots
```

**Linux** · CHANGES STATE
```bash
sudo sh -c 'journalctl --utc -o export > /mnt/evidence/journal.export'
sudo tar -czpf /mnt/evidence/var-log.tar.gz /var/log
```

**Windows (PowerShell)** · CHANGES STATE
```powershell
wevtutil epl Security E:\evidence\Security.evtx
wevtutil epl System E:\evidence\System.evtx
wevtutil epl Application E:\evidence\Application.evtx
wevtutil epl "Microsoft-Windows-PowerShell/Operational" E:\evidence\PowerShell.evtx
```

**macOS** · read-only
```bash
/usr/bin/log show --last 1h
```

**macOS** · CHANGES STATE
```bash
sudo /usr/bin/log collect --last 7d --output /Volumes/EVIDENCE/mac.logarchive
```

## 6. Hashes and handover

- [ ] Calculate SHA-256 hashes of the files: they show later whether anything changed. {#preserve-logs-memory-15}

**Linux** · CHANGES STATE
```bash
sudo sh -c 'cd /mnt/evidence && find . -type f ! -name SHA256SUMS -exec sha256sum {} + > SHA256SUMS'
```

**Windows (PowerShell)** · CHANGES STATE
```powershell
Get-ChildItem E:\evidence -File -Recurse | Get-FileHash -Algorithm SHA256 | Export-Csv E:\SHA256SUMS.csv -NoTypeInformation
```

**macOS** · CHANGES STATE
```bash
cd /Volumes/EVIDENCE && find . -type f ! -name SHA256SUMS -exec shasum -a 256 {} + > SHA256SUMS
```

To check later:

**Linux** · read-only
```bash
cd /mnt/evidence && sha256sum -c SHA256SUMS
```

**macOS** · read-only
```bash
cd /Volumes/EVIDENCE && shasum -a 256 -c SHA256SUMS
```

- [ ] Keep the drive disconnected and in a safe place. Analyse copies only. {#preserve-logs-memory-16}
- [ ] Record every handover in the [evidence log](evidence-log): from whom, to whom, when ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227); more in [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final)). {#preserve-logs-memory-17}
