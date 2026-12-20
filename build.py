# -*- coding: utf-8 -*-
import html

SECTIONS = [
    {
        "id": "apps", "title": "تطبيقات", "hint": "تطبيقات أندرويد بتتثبت على الموبايل",
        "projects": [
            {
                "name": "G Downloading",
                "alias": "جي داونلودينج جي داونلودنج تطبيق تحميل فيديو يوتيوب تيك توك انستجرام فيسبوك اندرويد apk downloader",
                "desc": "تطبيق أندرويد بيحمّل فيديو من أي منصة بجودات لحد 4K، ويحوّل الصيغ، وبدون إعلانات.",
                "img": "gdownloading.jpg",
                "links": [("صفحة التحميل", "https://gdownloading.vercel.app/download", True),
                          ("لوحة التحكم", "https://gdownloading.vercel.app/admin.html", False)],
            },
            {
                "name": "NetControl",
                "alias": "نيت كنترول نيتكونترول راوتر راوترك واي فاي شبكة باسورد اجهزة تطبيق اندرويد router apk",
                "desc": "تطبيق بيتحكم في راوتر البيت من الموبايل: اسم الشبكة والباسورد والأجهزة المتصلة.",
                "img": "netcontrol.jpg",
                "links": [("صفحة التحميل", "https://netcontrol-app.vercel.app/", True)],
            },
        ],
    },
    {
        "id": "sites", "title": "مواقع", "hint": "مواقع شغالة على النت",
        "projects": [
            {
                "name": "GEMY FILES",
                "alias": "جيمي فايل جيمي فايلز جيمى فايل ملفات ملف رفع تنزيل تخزين سايت files",
                "desc": "موقع ملفاتي الخاص: برفع فيه أي ملف وأنزّله من الموبايل أو اللابتوب، وفيه مجلدات مقفولة بكلمة سر.",
                "img": "gemyfiles.jpg",
                "links": [("الموقع", "https://gemy-files.vercel.app/", True)],
            },
            {
                "name": "الصحة والسلامة",
                "alias": "الإسعافات الأولية اسعافات اولية موقع صحة سلامة مساعد ذكي دروس اختبارات مستشفى first aid",
                "desc": "موقع إسعافات أولية بالعربي: دروس واختبارات، مساعد ذكي بيجاوب بأي صيغة، وحساب بيحفظ تقدمك.",
                "img": "firstaid.jpg",
                "links": [("الموقع", "https://first-aid-v2.vercel.app/", True),
                          ("لوحة التحكم", "https://first-aid-v2.vercel.app/admin.html", False)],
            },
            {
                "name": "Black Wins",
                "alias": "بلاك وينز بلاك وين منيو مطعم مشويات اوردر طلب واتساب menu restaurant",
                "desc": "منيو رقمي لمطعم Black Wins: تختار الأكل، تحدد الفرع، والطلب يروح على واتساب جاهز.",
                "img": "blackwins.jpg",
                "links": [("الموقع", "https://black-wins.vercel.app/", True),
                          ("لوحة التحكم", "https://black-wins.vercel.app/admin.html", False)],
            },
            {
                "name": "النمير",
                "alias": "النمير دهانات بحرية تشطيب منازل الوان منتجات alnamir paints",
                "desc": "موقع منتجات دهانات النمير البحرية وتشطيب المنازل، والعميل بيسأل عن السعر على واتساب.",
                "img": "alnamir.jpg",
                "links": [("الموقع", "https://0gemy.github.io/alnamir/", True)],
            },
        ],
    },
    {
        "id": "games", "title": "ألعاب", "hint": "ألعاب شغالة على الموبايل والكمبيوتر",
        "projects": [
            {
                "name": "Turbo Kids",
                "alias": "تيربو كيدز تيبربو كيدز اللعبة لعبة اطفال تعليمية حروف عربي انجليزي عربيات جراج turbokids game",
                "desc": "لعبة تعليمية للأطفال: حروف وكلمات وأرقام في سباق ثلاثي الأبعاد، مع جراج وعربيات وجوايز يومية.",
                "img": "turbokids.jpg",
                "links": [("اللعبة", "https://turbokids.dpdns.org/", True),
                          ("لوحة التحكم", "https://turbokids.vercel.app/admin.html", False)],
            },
        ],
    },
    {
        "id": "events", "title": "دعوات ومناسبات", "hint": "دعوات ومناسبات اتعملت مخصوص",
        "projects": [
            {
                "name": "ياسمين ويوسف",
                "alias": "دعوة خطوبة ياسمين ويوسف فرح مناسبة invitation engagement yasmin youssef",
                "desc": "دعوة خطوبة تفاعلية بتفتح بالفراشة، فيها معاد الحفل والمكان والعداد.",
                "img": "yasmin.jpg",
                "links": [("الدعوة", "https://yasmin-youssef-invite.vercel.app/", True),
                          ("لوحة الزيارات", "https://yasmin-youssef-invite.vercel.app/dashboard/", False)],
            },
            {
                "name": "عيد ميلاد يوكا",
                "alias": "يوكا عيد ميلاد هدية موقع مناسبة birthday yoka",
                "desc": "موقع عيد ميلاد يوكا: هدية بتفتح على تورتة ورسالة وحكايتنا وعداد لليوم.",
                "img": "yoka.jpg",
                "links": [("الموقع", "https://yoka-birthday.vercel.app/", True)],
            },
        ],
    },
    {
        "id": "personal", "title": "شخصي", "hint": "شغلي الشخصي",
        "projects": [
            {
                "name": "البورتفوليو",
                "alias": "بورتفوليو بروتوفوليو portfolio سيرة ذاتية اعمالي مشاريعي الواجهات front end gemy proffoluo",
                "desc": "بورتفوليو الواجهات الأمامية بتاعي، بالعربي والإنجليزي، مع المشاريع والسي في.",
                "img": "portfolio.jpg",
                "links": [("البورتفوليو", "https://proffoluo2.vercel.app/", True),
                          ("النسخة الجديدة", "https://0gemy.github.io/gemy-portfolio/", False)],
            },
        ],
    },
]

KEYWORDS = {
    "لوحة التحكم": "داشبورد dashboard admin لوحة تحكم ادارة إدارة",
    "لوحة الزيارات": "داشبورد dashboard زوار زيارات visits",
    "صفحة التحميل": "تحميل download apk تنزيل نزل",
    "الموقع": "الموقع site website سايت",
    "اللعبة": "لعبة game اللعبة",
    "الدعوة": "دعوة invite invitation",
    "البورتفوليو": "بورتفوليو portfolio سيرة ذاتية",
    "النسخة الجديدة": "نسخة جديدة new portfolio",
}

projects_total = sum(len(s["projects"]) for s in SECTIONS)
links_total = sum(len(p["links"]) for s in SECTIONS for p in s["projects"])


def esc(t):
    return html.escape(t, quote=True)


cards_html = []
for s in SECTIONS:
    cards = []
    for p in s["projects"]:
        first = next((l for l in p["links"] if l[2]), p["links"][0])
        links = "\n".join(
            '              <a class="btn{cls}" href="{href}" target="_blank" rel="noopener" data-label="{label}" data-keywords="{kw}">{label}<span class="arrow" aria-hidden="true">\u2197</span></a>'.format(
                cls=" primary" if prim else "", href=esc(href), label=esc(label), kw=esc(KEYWORDS.get(label, "")))
            for label, href, prim in p["links"])
        cards.append(
'''        <article class="card" data-name="{name}" data-alias="{alias}">
          <a class="thumb" href="{href}" target="_blank" rel="noopener" aria-label="{name}">
            <img src="assets/img/{img}" alt="صورة من {name}" loading="lazy" width="1200" height="675">
          </a>
          <div class="card-body">
            <h3 class="card-title">{name}</h3>
            <p class="card-desc">{desc}</p>
            <div class="card-links">
{links}
            </div>
          </div>
        </article>'''.format(name=esc(p["name"]), alias=esc(p["alias"]), href=esc(first[1]),
                             img=p["img"], desc=esc(p["desc"]), links=links))
    cards_html.append(
'''      <section class="section" id="{sid}" data-title="{title}" aria-labelledby="{sid}-h">
        <div class="section-head">
          <h2 id="{sid}-h">{title}</h2>
          <span class="count">{n}</span>
          <span class="hint">{hint}</span>
        </div>
        <div class="grid">
{cards}
        </div>
      </section>'''.format(sid=s["id"], title=esc(s["title"]), n=len(s["projects"]),
                           hint=esc(s["hint"]), cards="\n".join(cards)))

chips = "\n".join(
    '        <a href="#{sid}">{title}</a>'.format(sid=s["id"], title=esc(s["title"])) for s in SECTIONS)

doc = '''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GEMY — مركز المشاريع</title>
<meta name="description" content="كل مشاريع GEMY في مكان واحد: التطبيقات والمواقع والألعاب والدعوات، مع روابط الموقع وصفحة التحميل ولوحة التحكم لكل مشروع.">
<meta name="theme-color" content="#8d1f2d">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/plex-arabic-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/styles.css">
</head>
<body>

<header class="topbar">
  <div class="wrap topbar-inner">
    <div class="brand">
      <span class="mark" aria-hidden="true">G</span>
      <span class="brand-text"><strong>GEMY</strong><span class="brand-sub">مركز المشاريع</span></span>
    </div>
    <div class="search" role="search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>
      <label class="sr" for="q">ابحث في المشاريع والروابط</label>
      <input id="q" type="text" inputmode="search" autocomplete="off" placeholder="ابحث باسم المشروع أو الرابط… جيمي فايل، داشبورد، تحميل">
      <button id="clearBtn" class="clear" type="button" aria-label="مسح البحث" hidden>&times;</button>
    </div>
  </div>
</header>

<main>
  <section class="hero wrap">
    <h1>كل مشاريعي في مكان واحد</h1>
    <p>{ptotal} مشاريع و{ltotal} رابط — الموقع، صفحة التحميل، ولوحة التحكم لكل واحد. ابحث أو اختار القسم وادخل على طول.</p>
    <div class="stats">
      <span>{ptotal} مشاريع</span>
      <span>{ltotal} رابط</span>
      <span>{stotal} أقسام</span>
    </div>
  </section>

  <nav class="chips wrap" aria-label="أقسام المشاريع">
{chips}
  </nav>

  <section class="results wrap" id="results" hidden>
    <div class="results-box">
      <div class="results-head"><span id="resultsCount"></span><span>اضغط Enter لفتح أول نتيجة</span></div>
      <ul class="results-list" id="resultsList"></ul>
      <p class="no-results" id="noResults" hidden>مفيش حاجة بالاسم ده. جرّب كلمة تانية زي «تحميل» أو «داشبورد».</p>
    </div>
  </section>

  <div class="wrap">
{cards}
  </div>
</main>

<footer class="footer">
  <div class="wrap footer-inner">
    <span><strong>GEMY</strong> — مركز المشاريع · {ptotal} مشاريع و{ltotal} رابط</span>
    <span>كل الروابط بتفتح في تاب جديد</span>
  </div>
</footer>

<script src="assets/app.js" defer></script>
</body>
</html>
'''.format(ptotal=projects_total, ltotal=links_total, stotal=len(SECTIONS),
           chips=chips, cards="\n\n".join(cards_html))

open("index.html", "w", encoding="utf-8").write(doc)
print("projects", projects_total, "links", links_total, "sections", len(SECTIONS))
print("bytes", len(doc.encode()))
