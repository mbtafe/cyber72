---
id: dns-domain
title: Hijacked domain or DNS
last_reviewed: 2027-01-01
sources:
  - https://www.gov.uk/guidance/keeping-your-domain-name-secure
  - https://www.domreg.lt/en/faq/for-domain-registrants/how-to-request-or-terminate-registry-lock-service/
  - https://domreg.lt/en/faq/legal-practice/how-to-settle-the-disputes-regarding-lt-second-level-domain-name
  - https://www.domreg.lt/en/faq/for-domain-registrants/how-to-know-your-current-servicing-registrar/
  - https://www.domreg.lt/en/contacts/
  - https://www.iana.org/domains/root/db/lt.html
  - https://manpages.debian.org/trixie/whois/whois.1.en.html
  - https://bind9.readthedocs.io/en/latest/manpages.html
  - https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname
  - https://docs.openssl.org/master/man1/openssl-s_client/
  - https://docs.openssl.org/master/man1/openssl-x509/
  - https://certificate.transparency.dev/monitors/
  - https://crt.sh/
  - https://www.rfc-editor.org/rfc/rfc4034
---

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Your website shows something else, email stops arriving, or the registrar reports changes you did not make. Whoever controls your domain can receive your email and reset passwords, so act now.

## Take back control

- [ ] From a clean device, sign in to your registrar (where you bought the domain). Change the password, turn on multi-factor authentication, sign out other sessions. {#dns-domain-01}
- [ ] Take screenshots, then check contact email, phone, holder, users and API keys. Undo what you did not do. {#dns-domain-02}
- [ ] Secure the mailbox that receives the registrar's password resets ([email compromise](email-bec)). {#dns-domain-03}
- [ ] Cannot sign in, or the holder changed? Call the registrar now: say the domain is hijacked and ask them to stop transfers and changes. [WHOIS](https://www.domreg.lt/en/faq/for-domain-registrants/how-to-know-your-current-servicing-registrar/) shows who the registrar is. {#dns-domain-04}
- [ ] .lt domain and the registrar does not help? Write to the .lt registry DOMREG: hostmaster@domreg.lt ([contacts](https://www.domreg.lt/en/contacts/)). The registry [does not settle disputes](https://domreg.lt/en/faq/legal-practice/how-to-settle-the-disputes-regarding-lt-second-level-domain-name): that may take a court or arbitration. {#dns-domain-05}
- [ ] If DNS is hosted elsewhere (for example Cloudflare), do the same there ([cloud services](cloud-saas)). {#dns-domain-06}
- [ ] Warn staff and customers through another channel not to trust email or the website on your domain for now. Report to the [police](legal-police) and check [deadlines](legal-overview). {#dns-domain-07}

## What the world sees

Replace YOUR_DOMAIN with your domain. The name servers (`NS`) must match what the registry shows; a mismatch is a [serious sign of hijacking](https://www.gov.uk/guidance/keeping-your-domain-name-secure). Copy the results into the [evidence log](evidence-log).

The .lt registry record (registrar, status, name servers):

**Linux, macOS** · read-only
```bash
whois -h whois.domreg.lt YOUR_DOMAIN
```

DNS records. The last line asks the public resolver `1.1.1.1`, to compare with your own network's answer:

**Linux, macOS** · read-only
```bash
dig +short NS YOUR_DOMAIN
dig +short A YOUR_DOMAIN
dig +short MX YOUR_DOMAIN
dig +short TXT YOUR_DOMAIN
dig +short TXT _dmarc.YOUR_DOMAIN
dig +short DS YOUR_DOMAIN
dig @1.1.1.1 +short A YOUR_DOMAIN
```

**Windows (PowerShell)** · read-only
```powershell
Resolve-DnsName YOUR_DOMAIN -Type NS
Resolve-DnsName YOUR_DOMAIN -Type A
Resolve-DnsName YOUR_DOMAIN -Type MX
Resolve-DnsName YOUR_DOMAIN -Type TXT
Resolve-DnsName _dmarc.YOUR_DOMAIN -Type TXT
Resolve-DnsName YOUR_DOMAIN -Type A -Server 1.1.1.1
```

Which certificate the website shows now (issuer and dates):

**Linux, macOS** · read-only
```bash
echo | openssl s_client -connect YOUR_DOMAIN:443 -servername YOUR_DOMAIN 2>/dev/null |
  openssl x509 -noout -subject -issuer -dates -fingerprint -sha256
```

## Fix and lock

- [ ] Search your domain on [crt.sh](https://crt.sh/) (a public [certificate log monitor](https://certificate.transparency.dev/monitors/)). A certificate you did not request means someone may have proved control of the domain: ask its issuer to revoke it. {#dns-domain-08}
- [ ] Restore DNS records from your own copy or notes. Save unknown records as evidence, then delete them. {#dns-domain-09}
- [ ] Check the email records (SPF, DKIM, DMARC) for servers or keys that are not yours. {#dns-domain-10}
- [ ] The `DS` record belongs to DNSSEC ([RFC 4034](https://www.rfc-editor.org/rfc/rfc4034)). An empty answer means there is no DS record. If it appeared, vanished or changed without you, contact the registrar and do not delete it yourself: the site may stop resolving. {#dns-domain-11}
- [ ] Old answers stay cached for a while (TTL), so check again after fixing. {#dns-domain-12}
- [ ] Ask your registrar about [registry lock](https://www.domreg.lt/en/faq/for-domain-registrants/how-to-request-or-terminate-registry-lock-service/), so a password alone is not enough to change the domain. {#dns-domain-13}
- [ ] Change passwords of accounts whose reset emails go to this domain ([rotation order](credential-rotation)). {#dns-domain-14}
