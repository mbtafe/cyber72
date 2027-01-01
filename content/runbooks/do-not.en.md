---
id: do-not
title: What not to do
last_reviewed: 2027-01-01
sources:
  - https://www.rfc-editor.org/rfc/rfc3227.txt
  - https://www.cisa.gov/stopransomware/ransomware-guide
  - https://learn.microsoft.com/en-us/windows-server/identity/securing-privileged-access/reference-tools-logon-types
  - https://www.nomoreransom.org/en/ransomware-qa.html
  - https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0796
  - https://eur-lex.europa.eu/legal-content/LT/TXT/?uri=CELEX:32019R0796
  - https://www.ic3.gov/PSA/2020/PSA200406
---

A hasty action can destroy evidence or make the damage worse. Check this list before you press the button.

## With affected machines

- [ ] **Do not switch off or restart them.** Evidence held in memory is lost. Disconnect from the network instead. Power off only if you cannot disconnect and the damage is spreading. [How to isolate](isolate). {#do-not-01}
- [ ] **Do not delete, wipe or reinstall** before a copy has been made. {#do-not-02}
- [ ] **Do not run "cleaner" tools or delete suspicious files** before they are saved. [Preserving evidence](preserve-logs-memory). {#do-not-03}
- [ ] **Do not sign in with an admin account** on a suspect computer (directly or by remote desktop): it leaves data in memory that can be stolen. {#do-not-04}

## With accounts and communication

- [ ] **Do not discuss the incident over email or chat that may be compromised.** Phone each other. {#do-not-05}
- [ ] **Do not change passwords from a suspect device** or in random order. [The right order](credential-rotation). {#do-not-06}
- [ ] **Do not delete taken-over accounts or mailboxes.** Block sign-in – their data and history stay. {#do-not-07}
- [ ] **Do not trust new payment details or urgent requests in a message.** Check by phone, on a number you already had. {#do-not-08}
- [ ] **Do not call numbers from messages you received.** Use the [contact list](contacts) or an official website. {#do-not-09}

## With a ransom

- [ ] **Do not pay in a rush.** Paying does not guarantee you get your data back. [Ransomware page](ransomware). {#do-not-10}
- [ ] **Do not pay without a sanctions check.** The EU forbids making funds available, directly or indirectly, to people and organisations on its cyber-attack sanctions list ([Regulation (EU) 2019/796, Art. 3](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0796)). Talk to a lawyer and the police first. {#do-not-11}
- [ ] **Do not reply to the attacker** before you have decided who communicates and how. {#do-not-12}

## With restoring and notifying

- [ ] **Do not restore from a backup until you are sure it is clean** and the way in is closed. [Backups and restore](backups-restore). {#do-not-13}
- [ ] **Do not postpone notifications until everything is clear.** [Deadlines are running](legal-overview). {#do-not-14}
- [ ] **Do not publish guesses** to customers or in public. Say what you know, what you do not know yet and when you will update. {#do-not-15}
- [ ] **Do not look for someone to blame.** You need people to tell you openly what they clicked and saw. {#do-not-16}
