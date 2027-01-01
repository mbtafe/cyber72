---
id: isolate
title: Isolate affected computers and networks
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://www.rfc-editor.org/rfc/rfc3227
  - https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts
  - https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
  - https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html
  - https://man7.org/linux/man-pages/man8/ip.8.html
  - https://man7.org/linux/man-pages/man8/ip-link.8.html
  - https://man7.org/linux/man-pages/man8/ss.8.html
  - https://www.netfilter.org/projects/nftables/manpage.html
  - https://learn.microsoft.com/en-us/powershell/module/netadapter/get-netadapter
  - https://learn.microsoft.com/en-us/powershell/module/netadapter/disable-netadapter
  - https://learn.microsoft.com/en-us/powershell/module/netadapter/enable-netadapter
  - https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection
  - https://support.apple.com/guide/remote-desktop/about-networksetup-apdd0c5a2d5/mac
---

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Cut the attacker's connection but keep the device running. Disconnecting is not the same as switching off.

## First

- [ ] Write down the time and what you saw ([incident log](incident-log)). {#isolate-01}
- [ ] Do not shut down, reboot or reinstall ([what not to do](do-not)). {#isolate-02}
- [ ] If data is being encrypted or sent out right now, disconnect at once. If not, and someone knows how, [capture memory](preserve-logs-memory) first. {#isolate-03}
- [ ] Power a device off only if you cannot get it off the network any other way ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). Powering off destroys the evidence held in memory. {#isolate-04}

## Fastest method

- [ ] In the office: pull the network cable and turn off Wi-Fi. {#isolate-05}
- [ ] Many computers affected: disconnect them at the network switch ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#isolate-06}
- [ ] You have Microsoft Defender for Endpoint: press "Isolate device" on the device page ([how](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts)). Look for the same function in other security products. {#isolate-07}
- [ ] On the router or firewall, close internet-facing RDP, VPN and admin panels the attacker may have used. {#isolate-08}
- [ ] Disconnect backup storage so it cannot be damaged ([backups](backups-restore)). {#isolate-09}
- [ ] Discuss the incident by phone or another unaffected channel: the attacker may be reading your mail ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#isolate-10}

## Server in the cloud or at a hosting provider

- [ ] Restrict traffic with the provider's firewall, not inside the server. Allow only your own IP address ([AWS example](https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html); other providers: [cloud and SaaS](cloud-saas)). {#isolate-11}
- [ ] AWS: after you change the security group, existing connections can stay open. Use a network ACL to cut them ([AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)). {#isolate-12}
- [ ] Do not delete the server. Take a disk snapshot first ([preserve evidence](preserve-logs-memory)). {#isolate-13}

## Commands

Replace the words in CAPITALS.

**Linux** · read-only
```bash
ip -br addr
sudo ss -tunap
```

Warning: the next command also cuts your SSH session. Run it only if you have a console (physical or in the provider's panel).

**Linux** · CHANGES STATE
```bash
sudo ip link set dev IFACE down
```

Undo. The route to the internet may not come back by itself: if so, restart the server's networking (after the evidence is collected, a reboot also works).

**Linux** · CHANGES STATE
```bash
sudo ip link set dev IFACE up
```

Or keep a connection to one IP (IPv4) address of yours only. All other connections stop, including existing ones. A wrong address locks you out too, so have a console ready. The rules are lost after a reboot.

**Linux** · CHANGES STATE
```bash
sudo nft -f - <<'EOF'
table inet quarantine {
  chain input {
    type filter hook input priority -10; policy drop;
    iif "lo" accept
    ip saddr ADMIN_IP accept
  }
  chain output {
    type filter hook output priority -10; policy drop;
    oif "lo" accept
    ip daddr ADMIN_IP accept
  }
  chain forward {
    type filter hook forward priority -10; policy drop;
  }
}
EOF
```

Undo:

**Linux** · CHANGES STATE
```bash
sudo nft delete table inet quarantine
```

**Windows (PowerShell)** · read-only
```powershell
Get-NetAdapter
Get-NetTCPConnection -State Established
```

Run as administrator. On a remote computer you lose your connection after this command.

**Windows (PowerShell)** · CHANGES STATE
```powershell
Disable-NetAdapter -Name "ADAPTER_NAME" -Confirm:$false
```

Undo:

**Windows (PowerShell)** · CHANGES STATE
```powershell
Enable-NetAdapter -Name "ADAPTER_NAME"
```

**macOS** · read-only
```bash
networksetup -listallhardwareports
networksetup -listallnetworkservices
```

`en0` is usually Wi-Fi; check the output of the first command. `man networksetup` lists all options.

**macOS** · CHANGES STATE
```bash
sudo networksetup -setairportpower en0 off
sudo networksetup -setnetworkserviceenabled "SERVICE_NAME" off
```

Undo:

**macOS** · CHANGES STATE
```bash
sudo networksetup -setairportpower en0 on
sudo networksetup -setnetworkserviceenabled "SERVICE_NAME" on
```

## Check

- [ ] From another device, confirm the isolated computer can no longer be reached. Write down when you disconnected it. {#isolate-14}
- [ ] Leave it powered on and label it "Do not touch, do not switch off" ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227): do not shut down until the evidence is collected). {#isolate-15}
