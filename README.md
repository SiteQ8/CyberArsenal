# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> CyberArsenal

<!-- film -->
![Ten seconds of the index: the word memory leaves one tool of 77, and deleted files leaves two](docs/about/flow.gif)

Need a tool for a job? Search by the job.

**[Open it](https://siteq8.github.io/CyberArsenal/)** | [How it works](https://siteq8.github.io/CyberArsenal/about/) | [بالعربية](#بالعربية)
<!-- /film -->

An index of 77 security tools sorted by what they are for, with one line on what each tool does and links to its site and its code.

If this is your first security tool, start with [CyberSec Toolkit](https://github.com/SiteQ8/cybersec-toolkit) instead. It explains twenty tools, with three things to try first for each.

## How to use it

Say the job in the search field, such as `packets`, `deleted files` or `Kubernetes`, or type the name of a tool. Choose a kind from the list to see only its tools, and All kinds to bring back the whole index. To use the index without a connection, clone the repository and open `docs/index.html`.

## What is in it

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
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The workforce chapter of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), sends students to capture the flag competitions, where breaking in is lawful. This index is where they find what to practise with.

CyberArsenal is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
تبحث عن أداة؟ ابحث بالمهمة التي تريدها.

**[افتحها](https://siteq8.github.io/CyberArsenal/)** | [شرحها](https://siteq8.github.io/CyberArsenal/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل المسيرة المهنية من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) خريطة لتخصصات أمن المعلومات وتمرين على بناء مختبر في البيت، وفي هذا الفهرس ما يعمل به أهل كل تخصص.

&rlm;CyberArsenal من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE). It covers the index, not the tools, which have their own licences. The fonts of the pages are under the SIL Open Font License, see [OFL.txt](docs/about/fonts/OFL.txt).
