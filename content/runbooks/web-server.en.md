---
id: web-server
title: Compromised website or web server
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

> UNVERIFIED: we checked the commands against documentation but did not run them all. We ran no Windows or cloud commands, and only some Linux ones. Read what a command changes before you run it; if unsure, call a specialist.

Copy it, close it, find how they got in, and rebuild clean. Deleting one bad file is not enough.

## First

- [ ] Before you change anything, copy the server or take a disk snapshot, even if it is infected ([evidence](preserve-logs-memory), [WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-01}
- [ ] Close the site to visitors using the provider's firewall or control panel. Do not delete the server or files ([isolate](isolate)). {#web-server-02}
- [ ] Tell your hosting provider: the problem may reach beyond your site ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-03}
- [ ] The site takes payments or holds personal data: see [who to notify and by when](legal-overview) and [payment keys](cloud-saas). {#web-server-04}

## What the server runs

Below, replace `2026-12-25` with a date a few days before the first signs, and `/var/www` with your site folder.

The output of `nginx -T` can contain secrets, so do not post it publicly. On Debian and Ubuntu, `apache2ctl` can be used instead of `apachectl`.

**Linux** · read-only
```bash
sudo nginx -T
sudo apachectl -S
sudo apachectl -M
```

**Windows (PowerShell)** · read-only
```powershell
Import-Module WebAdministration
Get-Website
Get-WebGlobalModule
```

## Changed files and web shells

A web shell is a file the attacker leaves behind to run commands through the browser.

- [ ] Review recently changed files and PHP files in the `uploads` folder. {#web-server-05}

**Linux** · read-only
```bash
sudo find /var/www -type f \( -newermt "2026-12-25" -o -newerct "2026-12-25" \) -exec ls -l {} +
sudo find /var/www -type f -path '*/uploads/*' -name '*.ph*'
sudo grep -rnE 'eval\(|base64_decode|shell_exec|passthru|system\(|assert\(' /var/www --include='*.php'
```

A match is not proof: the same functions appear in legitimate code. The most reliable method is to compare with a clean copy of the same version ([NSA](https://github.com/nsacyber/Mitigating-Web-Shells), [CISA](https://www.cisa.gov/news-events/alerts/2020/04/22/nsa-asd-release-guidance-mitigating-web-shell-malware)).

**Linux** · read-only
```bash
sudo diff -rq /srv/clean-copy /var/www/SITE_DIR
```

**Windows (PowerShell)** · read-only
```powershell
Get-ChildItem C:\inetpub\wwwroot -Recurse -File | Where-Object { $_.LastWriteTime -gt '2026-12-25' -or $_.CreationTime -gt '2026-12-25' }
```

## Access logs

- [ ] Look for odd POST requests to files that should not be there. Write down IP addresses and times. {#web-server-06}

**Linux** · read-only
```bash
sudo zgrep -h '"POST ' /var/log/nginx/access.log* | awk '{print $1, $7}' | sort | uniq -c | sort -rn | head -30
```

Apache logs are usually in `/var/log/apache2` or `/var/log/httpd`. IIS: `%SystemDrive%\inetpub\logs\LogFiles` ([Microsoft](https://learn.microsoft.com/en-us/iis/manage/provisioning-and-managing-iis/managing-iis-log-file-storage)).

## How the attacker could get back

- [ ] Check scheduled tasks, services, new users and SSH keys. {#web-server-07}
- [ ] Do not delete unknown items straight away: write them down and copy them first. {#web-server-08}

**Linux** · read-only
```bash
sudo crontab -l -u root
sudo crontab -l -u www-data
ls -la /etc/cron.d /etc/cron.daily
systemctl list-timers --all
systemctl list-unit-files | grep enabled
getent passwd
sudo find /root /home -name authorized_keys -exec ls -l {} +
```

**Windows (PowerShell)** · read-only
```powershell
Get-ScheduledTask | Where-Object State -ne 'Disabled'
Get-Service | Where-Object Status -eq 'Running'
Get-LocalUser
Get-LocalGroupMember -Group "Administrators"
```

On Windows also use [Autoruns](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns). In IIS, check any module you do not recognise.

## WordPress

- [ ] Check core and plugin files, administrators, `wp-content/mu-plugins`, `.htaccess` and `wp-config.php` ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-09}

Run in the site folder. The plugin check only covers plugins WordPress.org has checksums for. Core `verify-checksums` does not load WordPress, but `user list` runs the site's code (including `mu-plugins`), so preferably run it on an isolated copy.

**Linux** · read-only
```bash
sudo -u www-data wp core verify-checksums
sudo -u www-data wp plugin verify-checksums --all
sudo -u www-data wp user list --role=administrator --skip-plugins --skip-themes
```

## Rebuild

- [ ] Rebuild on a new server from clean sources instead of cleaning in place: you cannot be sure you found everything. {#web-server-10}
- [ ] Take content from a backup made before the break-in ([backups](backups-restore)). {#web-server-11}
- [ ] Close the hole: update the system, applications and plugins, remove unused ones. {#web-server-12}
- [ ] Change all passwords and keys ([in this order](credential-rotation)). {#web-server-13}
- [ ] WordPress: change the secret keys so that everyone is logged out ([WordPress](https://wordpress.org/documentation/article/faq-my-site-was-hacked/)). {#web-server-14}

**Linux** · CHANGES STATE
```bash
sudo -u www-data wp config shuffle-salts
```

- [ ] After going back online, check logs and file changes for a few weeks. {#web-server-15}
