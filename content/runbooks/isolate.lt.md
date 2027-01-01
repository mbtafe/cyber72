---
id: isolate
title: Atjunkite paveiktus kompiuterius ir tinklą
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

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Nutraukite įsilaužėlio ryšį, bet įrenginį palikite įjungtą. Atjungti nuo tinklo nereiškia išjungti.

## Pirmiausia

- [ ] Užsirašykite laiką ir ką pamatėte ([incidento žurnalas](incident-log)). {#isolate-01}
- [ ] Neišjunkite, neperkraukite ir neperdiekite ([ko nedaryti](do-not)). {#isolate-02}
- [ ] Jei duomenys šiuo metu šifruojami ar siunčiami lauk, atjunkite iš karto. Jei ne ir turite, kas moka, pirma [nukopijuokite atmintį](preserve-logs-memory). {#isolate-03}
- [ ] Išjunkite įrenginį tik tada, kai niekaip nepavyksta jo atjungti nuo tinklo ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). Išjungus dingsta atmintyje buvę įrodymai. {#isolate-04}

## Greičiausias būdas

- [ ] Biure: ištraukite tinklo kabelį ir išjunkite „Wi-Fi“. {#isolate-05}
- [ ] Paveikta daug kompiuterių: atjunkite juos tinklo komutatoriuje (switch) ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#isolate-06}
- [ ] Turite „Microsoft Defender for Endpoint“: įrenginio puslapyje spauskite „Isolate device“ ([instrukcija](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts)). Kitose apsaugos programose ieškokite panašios funkcijos. {#isolate-07}
- [ ] Maršrutizatoriuje ar ugniasienėje uždarykite iš interneto pasiekiamą RDP, VPN ir valdymo skydus, kuriais galėjo pasinaudoti įsilaužėlis. {#isolate-08}
- [ ] Atjunkite atsarginių kopijų saugyklą, kad ji nebūtų sugadinta ([atsarginės kopijos](backups-restore)). {#isolate-09}
- [ ] Apie incidentą tarkitės telefonu ar kitu nepaveiktu kanalu: įsilaužėlis gali skaityti jūsų paštą ([CISA](https://www.cisa.gov/stopransomware/ransomware-guide)). {#isolate-10}

## Serveris debesyje ar pas prieglobos teikėją

- [ ] Ryšį ribokite teikėjo ugniasiene, ne serverio viduje. Leiskite tik savo IP adresą ([AWS pavyzdys](https://docs.aws.amazon.com/guardduty/latest/ug/compromised-ec2.html); kiti teikėjai: [debesija ir SaaS](cloud-saas)). {#isolate-11}
- [ ] AWS: pakeitus saugumo grupę, jau užmegzti ryšiai gali likti. Jiems nutraukti naudokite tinklo ACL ([AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html)). {#isolate-12}
- [ ] Neištrinkite serverio. Pirma padarykite disko momentinę kopiją (snapshot) ([įrodymų išsaugojimas](preserve-logs-memory)). {#isolate-13}

## Komandos

Pakeiskite žodžius DIDŽIOSIOMIS raidėmis.

**Linux** · tik skaito
```bash
ip -br addr
sudo ss -tunap
```

Įspėjimas: kita komanda nutraukia ir jūsų SSH ryšį. Vykdykite tik turėdami konsolę (fizinę arba teikėjo skyde).

**Linux** · KEIČIA BŪSENĄ
```bash
sudo ip link set dev IFACE down
```

Atšaukimas. Maršrutas į internetą gali savaime neatsistatyti: tada paleiskite serverio tinklo paslaugą iš naujo (surinkus įrodymus galima ir perkrauti).

**Linux** · KEIČIA BŪSENĄ
```bash
sudo ip link set dev IFACE up
```

Arba palikite ryšį tik su vienu savo IP (IPv4) adresu. Visi kiti ryšiai, ir jau užmegzti, nutrūks. Neteisingas adresas atjungs ir jus, todėl turėkite konsolę. Taisyklės dingsta perkrovus.

**Linux** · KEIČIA BŪSENĄ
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

Atšaukimas:

**Linux** · KEIČIA BŪSENĄ
```bash
sudo nft delete table inet quarantine
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-NetAdapter
Get-NetTCPConnection -State Established
```

Vykdykite kaip administratorius. Nuotoliniame kompiuteryje po šios komandos prarasite ryšį.

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
Disable-NetAdapter -Name "ADAPTER_NAME" -Confirm:$false
```

Atšaukimas:

**Windows (PowerShell)** · KEIČIA BŪSENĄ
```powershell
Enable-NetAdapter -Name "ADAPTER_NAME"
```

**macOS** · tik skaito
```bash
networksetup -listallhardwareports
networksetup -listallnetworkservices
```

„en0“ dažniausiai yra „Wi-Fi“; pasitikrinkite pirmos komandos rezultate. Visas parinktis rodo `man networksetup`.

**macOS** · KEIČIA BŪSENĄ
```bash
sudo networksetup -setairportpower en0 off
sudo networksetup -setnetworkserviceenabled "SERVICE_NAME" off
```

Atšaukimas:

**macOS** · KEIČIA BŪSENĄ
```bash
sudo networksetup -setairportpower en0 on
sudo networksetup -setnetworkserviceenabled "SERVICE_NAME" on
```

## Patikrinkite

- [ ] Iš kito įrenginio įsitikinkite, kad atjungtas kompiuteris nebepasiekiamas. Užsirašykite atjungimo laiką. {#isolate-14}
- [ ] Palikite jį įjungtą ir pažymėkite: „Neliesti, neišjungti“ ([RFC 3227](https://www.rfc-editor.org/rfc/rfc3227): neišjunkite, kol nesurinkti įrodymai). {#isolate-15}
