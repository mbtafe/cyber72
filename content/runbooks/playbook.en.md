---
id: playbook
title: The first 72 hours
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://csrc.nist.gov/pubs/sp/800/61/r3/final
  - https://www.rfc-editor.org/rfc/rfc3227.txt
  - https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/recovering/1-immediate-activities
---

Work from top to bottom. Tick what you have done and note the time. If you do not know something, write that down – do not guess.

The time blocks show the order of work, not legal deadlines. For deadlines see [Who to notify and by when](legal-overview).

## 0–1 h: stop the spread, destroy nothing

### Right now

- [ ] Write down the date, time and exactly what you noticed. Start the [incident log](incident-log). {#playbook-01}
- [ ] Name one person who makes decisions and one who does the technical work. Record decisions in the [decision log](decision-log). {#playbook-02}
- [ ] If money is gone or a payment went to a stranger's account, call your bank now ([contacts](contacts)). {#playbook-03}
- [ ] Coordinate by phone or another channel the attacker cannot read. Not the suspect email or chat. {#playbook-04}
- [ ] Read [what not to do](do-not). It takes two minutes. {#playbook-05}

### Contain

- [ ] Disconnect affected computers and servers from the network (cable, Wi-Fi) but leave them powered on: [how to isolate](isolate). {#playbook-06}
- [ ] Email or admin account taken over? Block sign-in and end active sessions: [email](email-bec), [order for changing credentials](credential-rotation). {#playbook-07}
- [ ] Protect your backups: unplug backup drives and pause automatic backup, sync and old-copy deletion. {#playbook-08}

### Preserve

- [ ] Photograph the screens: ransom note, errors, suspicious messages. {#playbook-09}

## 1–4 h: evidence and scope

### Preserve

- [ ] Before changing anything, capture memory and a disk image, or a virtual machine snapshot, of the most important affected machines: [preserving evidence](preserve-logs-memory). {#playbook-10}
- [ ] Export logs that expire: sign-in, email, firewall, VPN, cloud. Record each one in the [evidence log](evidence-log). {#playbook-11}

### Assess

- [ ] List affected systems, accounts and data. What is not working? How many staff and customers does it touch? {#playbook-12}
- [ ] Find the earliest sign: when and where it started. {#playbook-13}
- [ ] Open the page for your case: [ransomware](ransomware), [email fraud](email-bec), [website or server](web-server), [cloud and SaaS](cloud-saas), [domain and DNS](dns-domain), [supplier](supply-chain). {#playbook-14}
- [ ] Decide whether you need [outside specialists](responders). If you have cyber insurance, [call the insurer first](legal-insurer-bank). {#playbook-15}

### Notify

- [ ] Check [who you must notify and by when](legal-overview). Do it now: some deadlines are counted in hours. {#playbook-16}

## 4–24 h: close the way in and notify

### Contain

- [ ] From a clean device, change passwords and keys [in the given order](credential-rotation). {#playbook-17}
- [ ] Close the attacker's ways in: disable (do not delete) unknown accounts, revoke keys, close remote access and admin pages reachable from the internet. {#playbook-18}
- [ ] Look for other ways left open: new users, mail forwarding rules, scheduled tasks, OAuth apps, SSH keys. {#playbook-19}
- [ ] If you suspect a supplier, an IT provider or a software update, open the [supply chain page](supply-chain). {#playbook-20}

### Assess

- [ ] Was personal data accessed, stolen, damaged or lost? Write down the answer and what it is based on ([VDAI notification](legal-vdai)). {#playbook-21}
- [ ] Check that backups are clean and complete: [backups and restore](backups-restore). Do not restore yet. {#playbook-22}

### Notify

- [ ] Send the mandatory notifications. Do not wait until you know everything: [deadlines](legal-overview), [NKSC early warning](nksc-early-warning), [VDAI notification](vdai-breach). {#playbook-23}
- [ ] If it is a crime, [report it to the police](legal-police) ([report template](police-complaint)). {#playbook-24}
- [ ] Tell staff what happened, what to do and who speaks to outsiders ([template](staff-notice)). {#playbook-25}
- [ ] Warn partners by phone if this can affect them, for example through fake invoices sent from your mailbox ([template](customer-partner-notice)). {#playbook-26}

## 24–72 h: recover in a controlled way

### Recover

- [ ] Agree the order in which systems come back: [restore order](backups-restore). {#playbook-27}
- [ ] Reinstall affected machines from clean media. "Cleaning" them is not enough. {#playbook-28}
- [ ] Restore into a separate network first, check, and only then connect it to the rest. {#playbook-29}
- [ ] Before reconnecting, confirm: credentials changed, multi-factor authentication (MFA) on, the hole fixed. {#playbook-30}
- [ ] Watch sign-ins, new accounts and unusual outbound traffic closely. {#playbook-31}

### Assess and notify

- [ ] Reassess the scope. Send new facts to the authorities you have already notified. {#playbook-32}
- [ ] Where required, inform the affected people: [when it is required](legal-vdai), [template](data-subject-notice). {#playbook-33}
- [ ] Go through [all deadlines](legal-overview) again. {#playbook-34}
- [ ] Set up shifts. People need to sleep and eat – tired people make mistakes. {#playbook-35}

## After

- [ ] If required, submit the [final report](legal-nksc). {#playbook-36}
- [ ] Review the incident without blame: how they got in, what worked, 3–5 fixes with an owner and a date ([template](post-incident-review)). {#playbook-37}
- [ ] Keep evidence and logs. Ask your lawyer, the police and the insurer before deleting anything. {#playbook-38}
- [ ] Watch more closely for several weeks: stolen data can be used later. {#playbook-39}
- [ ] Update your [preparation list](prepare). {#playbook-40}
