'use strict';

// Every project shown on the hub. Nothing here is ever served to a visitor
// without a valid session cookie: api/hub.js renders it server-side only.

const SECTIONS = [
  {
    id: 'apps',
    title: 'تطبيقات',
    hint: 'تطبيقات أندرويد بتتثبت على الموبايل',
    projects: [
      {
        name: 'G Downloading',
        alias: 'جي داونلودينج جي داونلودنج تطبيق تحميل فيديو يوتيوب تيك توك انستجرام فيسبوك اندرويد apk downloader',
        desc: 'تطبيق أندرويد بيحمّل فيديو من أي منصة بجودات لحد 4K، ويحوّل الصيغ، وبدون إعلانات.',
        img: 'gdownloading.jpg',
        links: [
          { label: 'صفحة التحميل', href: 'https://gdownloading.vercel.app/download', primary: true },
          { label: 'لوحة التحكم', href: 'https://gdownloading.vercel.app/admin.html' }
        ]
      },
      {
        name: 'NetControl',
        alias: 'نيت كنترول نيتكونترول راوتر راوترك واي فاي شبكة باسورد اجهزة تطبيق اندرويد router apk',
        desc: 'تطبيق بيتحكم في راوتر البيت من الموبايل: اسم الشبكة والباسورد والأجهزة المتصلة.',
        img: 'netcontrol.jpg',
        links: [
          { label: 'صفحة التحميل', href: 'https://netcontrol-app.vercel.app/', primary: true }
        ]
      }
    ]
  },
  {
    id: 'sites',
    title: 'مواقع',
    hint: 'مواقع شغالة على النت',
    projects: [
      {
        name: 'GEMY FILES',
        alias: 'جيمي فايل جيمي فايلز جيمى فايل ملفات ملف رفع تنزيل تخزين سايت files',
        desc: 'موقع ملفاتي الخاص: برفع فيه أي ملف وأنزّله من الموبايل أو اللابتوب، وفيه مجلدات مقفولة بكلمة سر.',
        img: 'gemyfiles.jpg',
        links: [
          { label: 'الموقع', href: 'https://gemy-files.vercel.app/', primary: true }
        ]
      },
      {
        name: 'الصحة والسلامة',
        alias: 'الإسعافات الأولية اسعافات اولية موقع صحة سلامة مساعد ذكي دروس اختبارات مستشفى first aid',
        desc: 'موقع إسعافات أولية بالعربي: دروس واختبارات، مساعد ذكي بيجاوب بأي صيغة، وحساب بيحفظ تقدمك.',
        img: 'firstaid.jpg',
        links: [
          { label: 'الموقع', href: 'https://first-aid-v2.vercel.app/', primary: true },
          { label: 'لوحة التحكم', href: 'https://first-aid-v2.vercel.app/admin.html' }
        ]
      },
      {
        name: 'Black Wins',
        alias: 'بلاك وينز بلاك وين منيو مطعم مشويات اوردر طلب واتساب menu restaurant',
        desc: 'منيو رقمي لمطعم Black Wins: تختار الأكل، تحدد الفرع، والطلب يروح على واتساب جاهز.',
        img: 'blackwins.jpg',
        // The site is blanked on purpose (see RESTORE.md in its repo). No links on
        // purpose: the card must not send anyone to a blank page.
        paused: true,
        pauseNote: 'الموقع متوقف مؤقتًا عن العمل بأمر من صاحبه. الكارت هنا للتوثيق بس، ومفيش لينك شغال دلوقتي.',
        links: []
      },
      {
        name: 'النمير',
        alias: 'النمير دهانات بحرية تشطيب منازل الوان منتجات alnamir paints',
        desc: 'موقع منتجات دهانات النمير البحرية وتشطيب المنازل، والعميل بيسأل عن السعر على واتساب.',
        img: 'alnamir.jpg',
        links: [
          { label: 'الموقع', href: 'https://0gemy.github.io/alnamir/', primary: true }
        ]
      }
    ]
  },
  {
    id: 'games',
    title: 'ألعاب',
    hint: 'ألعاب شغالة على الموبايل والكمبيوتر',
    projects: [
      {
        name: 'Turbo Kids',
        alias: 'تيربو كيدز تيبربو كيدز اللعبة لعبة اطفال تعليمية حروف عربي انجليزي عربيات جراج turbokids game',
        desc: 'لعبة تعليمية للأطفال: حروف وكلمات وأرقام في سباق ثلاثي الأبعاد، مع جراج وعربيات وجوايز يومية.',
        img: 'turbokids.jpg',
        links: [
          { label: 'اللعبة', href: 'https://turbokids.dpdns.org/', primary: true },
          { label: 'لوحة التحكم', href: 'https://turbokids.vercel.app/admin.html' }
        ]
      }
    ]
  },
  {
    id: 'events',
    title: 'دعوات ومناسبات',
    hint: 'دعوات ومناسبات اتعملت مخصوص',
    projects: [
      {
        name: 'ياسمين ويوسف',
        alias: 'دعوة خطوبة ياسمين ويوسف فرح مناسبة invitation engagement yasmin youssef',
        desc: 'دعوة خطوبة تفاعلية بتفتح بالفراشة، فيها معاد الحفل والمكان والعداد.',
        img: 'yasmin.jpg',
        links: [
          { label: 'الدعوة', href: 'https://yasmin-youssef-invite.vercel.app/', primary: true },
          { label: 'لوحة الزيارات', href: 'https://yasmin-youssef-invite.vercel.app/dashboard/' }
        ]
      }
    ]
  },
  {
    id: 'personal',
    title: 'شخصي',
    hint: 'شغلي الشخصي',
    projects: [
      {
        name: 'البورتفوليو',
        alias: 'بورتفوليو بروتوفوليو portfolio سيرة ذاتية اعمالي مشاريعي الواجهات front end gemy proffoluo',
        desc: 'بورتفوليو الواجهات الأمامية بتاعي، بالعربي والإنجليزي، مع المشاريع والسي في.',
        img: 'portfolio.jpg',
        links: [
          { label: 'البورتفوليو', href: 'https://proffoluo2.vercel.app/', primary: true },
          { label: 'النسخة الجديدة', href: 'https://0gemy.github.io/gemy-portfolio/' }
        ]
      }
    ]
  }
];

const KEYWORDS = {
  'لوحة التحكم': 'داشبورد dashboard admin لوحة تحكم ادارة إدارة',
  'لوحة الزيارات': 'داشبورد dashboard زوار زيارات visits',
  'صفحة التحميل': 'تحميل download apk تنزيل نزل',
  'الموقع': 'الموقع site website سايت',
  'اللعبة': 'لعبة game اللعبة',
  'الدعوة': 'دعوة invite invitation',
  'البورتفوليو': 'بورتفوليو portfolio سيرة ذاتية',
  'النسخة الجديدة': 'نسخة جديدة new portfolio'
};

module.exports = { SECTIONS, KEYWORDS };
