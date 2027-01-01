---
id: dns-domain
title: Perimtas domenas ar DNS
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

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Svetainė rodo svetimą turinį, neateina laiškai arba registratorius praneša apie pakeitimus, kurių nedarėte. Kas valdo jūsų domeną, gali gauti jūsų paštą ir atkurti slaptažodžius, todėl veikite nedelsdami.

## Susigrąžinkite valdymą

- [ ] Iš švaraus įrenginio prisijunkite prie registratoriaus (ten, kur pirkote domeną). Pakeiskite slaptažodį, įjunkite dviejų veiksnių autentifikaciją, atjunkite kitus seansus. {#dns-domain-01}
- [ ] Nufotografuokite ekraną, tada patikrinkite kontaktinį el. paštą, telefoną, valdytoją, naudotojus ir API raktus. Atšaukite, ko nedarėte. {#dns-domain-02}
- [ ] Apsaugokite pašto dėžutę, į kurią registratorius siunčia slaptažodžio atkūrimo laiškus ([perimtas paštas](email-bec)). {#dns-domain-03}
- [ ] Nepavyksta prisijungti ar pakeistas valdytojas? Tuoj pat skambinkite registratoriui: pasakykite, kad domenas perimtas, prašykite sustabdyti perkėlimus ir pakeitimus. Registratorių rodo [WHOIS](https://www.domreg.lt/en/faq/for-domain-registrants/how-to-know-your-current-servicing-registrar/). {#dns-domain-04}
- [ ] .lt domenas, o registratorius nepadeda? Rašykite .lt registrui DOMREG: hostmaster@domreg.lt ([kontaktai](https://www.domreg.lt/en/contacts/)). Registras [ginčų nesprendžia](https://domreg.lt/en/faq/legal-practice/how-to-settle-the-disputes-regarding-lt-second-level-domain-name) – tam gali reikėti teismo ar arbitražo. {#dns-domain-05}
- [ ] Jei DNS valdomas kitur (pvz., „Cloudflare“), tą patį padarykite ir ten ([debesijos paslaugos](cloud-saas)). {#dns-domain-06}
- [ ] Kitu kanalu įspėkite darbuotojus ir klientus, kad kol kas nepasitikėtų jūsų domeno laiškais ir svetaine. Praneškite [policijai](legal-police) ir patikrinkite [terminus](legal-overview). {#dns-domain-07}

## Ką mato pasaulis

Vietoj YOUR_DOMAIN įrašykite savo domeną. Vardų serveriai (`NS`) turi sutapti su tais, kuriuos rodo registras; nesutapimas – [rimtas perėmimo požymis](https://www.gov.uk/guidance/keeping-your-domain-name-secure). Rezultatus nusikopijuokite į [įrodymų žurnalą](evidence-log).

.lt registro įrašas (registratorius, būsena, vardų serveriai):

**Linux, macOS** · tik skaito
```bash
whois -h whois.domreg.lt YOUR_DOMAIN
```

DNS įrašai. Paskutinė eilutė klausia viešo serverio `1.1.1.1`, kad palygintumėte su savo tinklo atsakymu:

**Linux, macOS** · tik skaito
```bash
dig +short NS YOUR_DOMAIN
dig +short A YOUR_DOMAIN
dig +short MX YOUR_DOMAIN
dig +short TXT YOUR_DOMAIN
dig +short TXT _dmarc.YOUR_DOMAIN
dig +short DS YOUR_DOMAIN
dig @1.1.1.1 +short A YOUR_DOMAIN
```

**Windows (PowerShell)** · tik skaito
```powershell
Resolve-DnsName YOUR_DOMAIN -Type NS
Resolve-DnsName YOUR_DOMAIN -Type A
Resolve-DnsName YOUR_DOMAIN -Type MX
Resolve-DnsName YOUR_DOMAIN -Type TXT
Resolve-DnsName _dmarc.YOUR_DOMAIN -Type TXT
Resolve-DnsName YOUR_DOMAIN -Type A -Server 1.1.1.1
```

Kokį sertifikatą dabar rodo svetainė (kas išdavė, nuo kada):

**Linux, macOS** · tik skaito
```bash
echo | openssl s_client -connect YOUR_DOMAIN:443 -servername YOUR_DOMAIN 2>/dev/null |
  openssl x509 -noout -subject -issuer -dates -fingerprint -sha256
```

## Sutvarkykite ir užrakinkite

- [ ] Paieškokite savo domeno svetainėje [crt.sh](https://crt.sh/) (viešas [sertifikatų žurnalų stebėjimo](https://certificate.transparency.dev/monitors/) įrankis). Neprašytas sertifikatas reiškia, kad kažkas galėjo įrodyti domeno valdymą: prašykite jį išdavusios įstaigos atšaukti. {#dns-domain-08}
- [ ] Atkurkite DNS įrašus pagal savo kopiją ar užrašus. Nežinomus įrašus išsaugokite kaip įrodymą ir ištrinkite. {#dns-domain-09}
- [ ] Patikrinkite pašto įrašus (SPF, DKIM, DMARC): ar juose nėra svetimų serverių ar raktų. {#dns-domain-10}
- [ ] `DS` įrašas susijęs su DNSSEC ([RFC 4034](https://www.rfc-editor.org/rfc/rfc4034)). Tuščias atsakymas reiškia, kad DS įrašo nėra. Jei jis atsirado, dingo ar pasikeitė be jūsų žinios, kreipkitės į registratorių ir patys netrinkite – svetainė gali nustoti veikti. {#dns-domain-11}
- [ ] Seni atsakymai kurį laiką lieka tarpinėje atmintyje (TTL), todėl po pataisymo tikrinkite dar kartą. {#dns-domain-12}
- [ ] Paklauskite registratoriaus apie registro užraktą ([registry lock](https://www.domreg.lt/en/faq/for-domain-registrants/how-to-request-or-terminate-registry-lock-service/)), kad pakeitimų nebūtų galima atlikti vien su slaptažodžiu. {#dns-domain-13}
- [ ] Pakeiskite slaptažodžius paskyrų, kurių atkūrimo laiškai ateina į šį domeną ([keitimo tvarka](credential-rotation)). {#dns-domain-14}
