<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="CyberArsenal">
  </picture>
</p>
<!-- /logo -->

# CyberArsenal

An index of 77 security tools sorted by what they are for, with one line on what each tool does and links to its site and its code.

[![The page: a shelf of twelve books, one for each kind of tool, and the first tools under it](docs/about/shot-en.webp)](https://siteq8.github.io/CyberArsenal/)

## How to use it

Open [siteq8.github.io/CyberArsenal](https://siteq8.github.io/CyberArsenal/), or clone the repository and open `docs/index.html`. Take a book from the shelf to see one kind of tool, or search by name or by purpose, such as `packets` or `Kubernetes`. The leaning book brings back all of them.

## What is on the shelf

| Kind | Tools | Some of them |
|---|---|---|
| Network | 10 | Nmap, Wireshark, Zeek, Suricata, OpenVAS |
| Web applications | 10 | ZAP, sqlmap, Nuclei, ffuf |
| Exploitation | 7 | Metasploit Framework, Impacket, SearchSploit |
| Forensics | 7 | Autopsy, Volatility 3, The Sleuth Kit, ExifTool |
| Malware analysis | 7 | YARA, Ghidra, radare2, REMnux |
| OSINT | 7 | theHarvester, SpiderFoot, Amass, Subfinder |
| Passwords | 6 | Hashcat, John the Ripper, Hydra, SecLists |
| Wireless | 5 | Aircrack-ng, Kismet, bettercap |
| Reverse engineering | 5 | x64dbg, Frida, angr, Rizin, Binary Ninja |
| Cloud and containers | 5 | Trivy, Falco, Prowler, ScoutSuite, kube-bench |
| Social engineering | 3 | Gophish, Social-Engineer Toolkit, Evilginx |
| Cryptography | 5 | OpenSSL, GnuPG, CyberChef, hashdeep, Steghide |

Almost all of them publish their source. Four do not and are marked: KAPE, PEview, Maltego Graph CE and Binary Ninja. Three are marked as archived by their authors: Empire, Cuckoo Sandbox and CrackMapExec. For each of them the line names the project that carries the work on. The list was last checked in December 2026.

## Adding a tool

The list is in `docs/tools.js`, one tool to a line under its kind. Copy a line, change it, and send a pull request. Written out, a line looks like this:

```js
{ name: 'Zeek',
  what: 'Watches a network and writes structured logs of its connections.',
  site: 'https://zeek.org',
  code: 'https://github.com/zeek/zeek',
  lang: 'C++',
  tags: 'traffic analysis IDS logging NIDS' },
```

`what` is one plain sentence that says what the tool does. Add `archived: true` when its authors have closed the project, and use `closed: true` in place of `code` and `lang` when the source is not published. `tags` holds the other words people search with, and `node --test` checks that the search still finds what it should.

## Before you use them

The index is for learning and for authorised work. Use the tools only on systems you own or have written permission to test: testing a system without permission is a crime in Kuwait and across the Gulf, whatever the intention. A tool in the index is not a recommendation.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CyberArsenal is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The index says beside each tool when its authors have archived the project, so the book does not go on recommending something nobody maintains. It adds:

- Tools that check the settings of cloud accounts and containers (chapter 8, Network and Cloud Security, Residency and Sovereignty)
- Free tools for detecting intrusions and watching network traffic (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- Tools for examining disks, memory and malware (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- The tools of each specialism in one place, for someone choosing a path (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/CyberArsenal/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

&rlm;CyberArsenal فهرس لأدوات أمن المعلومات مرتبة بحسب استعمالها، ومع كل أداة سطر يقول ما تفعله ورابط إلى موقعها وشيفرتها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

لا يوصي الكتاب بأداة تركها أصحابها، لأن الفهرس يذكر بجانب كل أداة إن كان مشروعها قد توقف.

- أدوات مجانية لكشف التسلل ومراقبة حركة الشبكة (الفصل 7، أمن الشبكات)
- أدوات تفحص إعدادات السحابة والحاويات (الفصل 10، أمن الحوسبة السحابية)
- أدوات فحص الأقراص والذاكرة والبرمجيات الخبيثة (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)
- أدوات كل تخصص مجتمعة في مكان واحد، لمن يختار مساره (الفصل 19، المسيرة المهنية في أمن المعلومات)

في [صفحة عن الأداة](https://siteq8.github.io/CyberArsenal/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE). It covers the index, not the tools, which have their own licences. The font of the page is Alexandria, under the SIL Open Font License.
