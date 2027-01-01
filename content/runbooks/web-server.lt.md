---
id: web-server
title: Įsilaužta į svetainę ar interneto serverį
last_reviewed: 2027-01-01
sources:
  - https://www.cisa.gov/news-events/alerts/2020/04/22/nsa-asd-release-guidance-mitigating-web-shell-malware
  - https://github.com/nsacyber/Mitigating-Web-Shells
  - https://wordpress.org/documentation/article/faq-my-site-was-hacked/
  - https://nginx.org/en/docs/switches.html
  - https://nginx.org/en/docs/http/ngx_http_log_module.html
  - https://httpd.apache.org/docs/2.4/programs/apachectl.html
  - https://httpd.apache.org/docs/2.4/programs/httpd.html
  - https://learn.microsoft.com/en-us/powershell/module/webadministration/get-website
  - https://learn.microsoft.com/en-us/powershell/module/webadministration/get-webglobalmodule
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem
  - https://learn.microsoft.com/en-us/iis/manage/provisioning-and-managing-iis/managing-iis-log-file-storage
  - https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/get-scheduledtask
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/get-localuser
  - https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/get-localgroupmember
  - https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns
  - https://man7.org/linux/man-pages/man1/find.1.html
  - https://man7.org/linux/man-pages/man1/grep.1.html
  - https://man7.org/linux/man-pages/man1/diff.1.html
  - https://manpages.debian.org/bookworm/gzip/zgrep.1.en.html
  - https://man7.org/linux/man-pages/man1/crontab.1.html
  - https://www.freedesktop.org/software/systemd/man/latest/systemctl.html
  - https://man7.org/linux/man-pages/man1/getent.1.html
  - https://developer.wordpress.org/cli/commands/core/verify-checksums/
  - https://developer.wordpress.org/cli/commands/plugin/verify-checksums/
  - https://developer.wordpress.org/cli/commands/user/list/
  - https://developer.wordpress.org/cli/commands/config/shuffle-salts/
  - https://make.wordpress.org/cli/handbook/references/config/
---

> NEPATIKRINTA: komandas sutikrinome su dokumentacija, bet ne visas paleidome. „Windows“ ir debesijos komandų nevykdėme, „Linux“ – tik dalį. Prieš vykdydami perskaitykite, ką komanda keičia; abejojate – kvieskite specialistą.

Nukopijuokite, uždarykite, raskite, kaip įsilaužta, ir atkurkite švariai. Ištrinti vieną blogą failą neužtenka.

## Pirmiausia

- [ ] Prieš ką nors keisdami, nukopijuokite serverį ar padarykite disko momentinę kopiją, net jei ji užkrėsta ([įrodymai](preserve-logs-memory), [WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-01}
- [ ] Uždarykite svetainę lankytojams teikėjo ugniasiene ar valdymo skydu. Serverio ir failų netrinkite ([atjungimas](isolate)). {#web-server-02}
- [ ] Praneškite prieglobos teikėjui: problema gali apimti ne tik jūsų svetainę ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-03}
- [ ] Svetainėje yra mokėjimai ar asmens duomenys: peržiūrėkite [kam ir iki kada pranešti](legal-overview) ir [mokėjimų raktus](cloud-saas). {#web-server-04}

## Ką serveris vykdo

Toliau `2026-12-25` pakeiskite data kelios dienos prieš pirmus požymius, o `/var/www` – savo svetainės aplanku.

`nginx -T` rezultate gali būti slaptų reikšmių, todėl jo viešai neskelbkite. Debian ir Ubuntu vietoj `apachectl` galima `apache2ctl`.

**Linux** · tik skaito
```bash
sudo nginx -T
sudo apachectl -S
sudo apachectl -M
```

**Windows (PowerShell)** · tik skaito
```powershell
Import-Module WebAdministration
Get-Website
Get-WebGlobalModule
```

## Pakeisti failai ir „web shell“

„Web shell“ – įsilaužėlio paliktas failas, leidžiantis per naršyklę vykdyti komandas.

- [ ] Peržiūrėkite naujai pakeistus failus ir PHP failus įkėlimų (`uploads`) aplanke. {#web-server-05}

**Linux** · tik skaito
```bash
sudo find /var/www -type f \( -newermt "2026-12-25" -o -newerct "2026-12-25" \) -exec ls -l {} +
sudo find /var/www -type f -path '*/uploads/*' -name '*.ph*'
sudo grep -rnE 'eval\(|base64_decode|shell_exec|passthru|system\(|assert\(' /var/www --include='*.php'
```

Radinys dar nėra įrodymas: tokios funkcijos būna ir tvarkingame kode. Patikimiausia lyginti su švaria tos pačios versijos kopija ([NSA](https://github.com/nsacyber/Mitigating-Web-Shells), [CISA](https://www.cisa.gov/news-events/alerts/2020/04/22/nsa-asd-release-guidance-mitigating-web-shell-malware)).

**Linux** · tik skaito
```bash
sudo diff -rq /srv/clean-copy /var/www/SITE_DIR
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-ChildItem C:\inetpub\wwwroot -Recurse -File | Where-Object { $_.LastWriteTime -gt '2026-12-25' -or $_.CreationTime -gt '2026-12-25' }
```

## Prieigos žurnalai

- [ ] Ieškokite keistų POST užklausų į failus, kurių neturėtų būti. Užsirašykite IP adresus ir laikus. {#web-server-06}

**Linux** · tik skaito
```bash
sudo zgrep -h '"POST ' /var/log/nginx/access.log* | awk '{print $1, $7}' | sort | uniq -c | sort -rn | head -30
```

Apache žurnalai paprastai yra `/var/log/apache2` arba `/var/log/httpd`. IIS – `%SystemDrive%\inetpub\logs\LogFiles` ([Microsoft](https://learn.microsoft.com/en-us/iis/manage/provisioning-and-managing-iis/managing-iis-log-file-storage)).

## Kaip įsilaužėlis gali sugrįžti

- [ ] Patikrinkite suplanuotas užduotis, paslaugas, naujus naudotojus ir SSH raktus. {#web-server-07}
- [ ] Neatpažintų dalykų netrinkite iš karto: pirma užsirašykite ir nukopijuokite. {#web-server-08}

**Linux** · tik skaito
```bash
sudo crontab -l -u root
sudo crontab -l -u www-data
ls -la /etc/cron.d /etc/cron.daily
systemctl list-timers --all
systemctl list-unit-files | grep enabled
getent passwd
sudo find /root /home -name authorized_keys -exec ls -l {} +
```

**Windows (PowerShell)** · tik skaito
```powershell
Get-ScheduledTask | Where-Object State -ne 'Disabled'
Get-Service | Where-Object Status -eq 'Running'
Get-LocalUser
Get-LocalGroupMember -Group "Administrators"
```

Windows taip pat naudokite [Autoruns](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns). IIS patikrinkite modulius, kurių neatpažįstate.

## WordPress

- [ ] Patikrinkite branduolio ir įskiepių failus, administratorius, `wp-content/mu-plugins`, `.htaccess` ir `wp-config.php` ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-09}

Vykdykite svetainės aplanke. Įskiepių patikra apima tik tuos, kurių kontrolines sumas turi WordPress.org. `verify-checksums` branduoliui WordPress neįkelia, o `user list` įkelia svetainės kodą (įskaitant `mu-plugins`), todėl jį geriausia vykdyti atskirtoje kopijoje.

**Linux** · tik skaito
```bash
sudo -u www-data wp core verify-checksums
sudo -u www-data wp plugin verify-checksums --all
sudo -u www-data wp user list --role=administrator --skip-plugins --skip-themes
```

## Atkūrimas

- [ ] Atkurkite naujame serveryje iš švarių šaltinių, o ne valykite vietoje: negalite būti tikri, kad radote viską. {#web-server-10}
- [ ] Turinį imkite iš kopijos, darytos prieš įsilaužimą ([atsarginės kopijos](backups-restore)). {#web-server-11}
- [ ] Užlopykite spragą: atnaujinkite sistemą, programas ir įskiepius, pašalinkite nenaudojamus. {#web-server-12}
- [ ] Pakeiskite visus slaptažodžius ir raktus ([eilės tvarka](credential-rotation)). {#web-server-13}
- [ ] WordPress: pakeiskite slaptuosius raktus, kad visi būtų atjungti ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-14}

**Linux** · KEIČIA BŪSENĄ
```bash
sudo -u www-data wp config shuffle-salts
```

- [ ] Įjungę svetainę, kelias savaites tikrinkite žurnalus ir failų pakeitimus. {#web-server-15}
