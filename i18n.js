/* i18n — TR / EN dictionary
   - [data-i18n]       -> textContent
   - [data-i18n-html]  -> innerHTML (trusted strings from this file only)  */
const I18N = {
  tr: {
    title: 'Şahin Şanlı — Mobil Geliştirici',
    metaDesc: 'Şahin Şanlı — iOS (Swift) ve Flutter ile mobil uygulamalar geliştiren yazılım mühendisi.',
    loaderLabel: 'Yükleniyor',
    skipLink: 'İçeriğe geç',
    navWork: 'İşler', navAbout: 'Hakkımda', navExperience: 'Deneyim', navContact: 'İletişim',
    navRole: 'Mobil Geliştirici — iOS & Flutter',
    menuOpen: 'Menü', menuClose: 'Kapat',
    heroRole: 'Yazılım Mühendisi', heroRole2: 'Mobil — iOS / Flutter',
    heroLoc: 'Türkiye merkezli',
    heroAvailable: 'Yeni fırsatlara açık', heroAvailable2: 'Tam zamanlı roller',
    heroIntro: 'iOS ve Flutter ile <em>hissi doğru</em> mobil uygulamalar geliştiriyorum — ilk fikirden çalışan ürüne kadar.',
    scrollHint: 'Seçili işler (04)',

    statement: 'Yazılım mühendisiyim. Swift ve Flutter ile <em>detayı</em> önemseyen, her <em>dokunuşu</em> iyi hissettiren mobil deneyimler tasarlayıp kodluyorum.',
    aboutLead: 'Karadeniz Teknik Üniversitesi Yazılım Mühendisliği mezunuyum (2026).',
    aboutP1: "Flutter ve native iOS (Swift) ile Firebase ve harici API entegrasyonlu mobil uygulamalar geliştiriyorum. Soundmap'i staj sürecinde harita entegrasyonu, ses kayıt/oynatma ve Firebase altyapısıyla uçtan uca geliştirdim; SoundNoter'da Gemini API ile ses kayıtlarını metne çeviren ve özetleyen bir iOS uygulaması yaptım.",
    aboutP2: 'Kodlama ajanlarıyla (Codex, Claude) çalışıyorum; mimari, tasarım ve kalite kararlarını kendim yönetiyorum. Mobil uygulamalara AI özelliklerini entegre etmeye de ilgi duyuyorum.',
    fact1: 'Staj', fact2: 'Mobil uygulama', fact3: 'Platform — iOS & Flutter',

    workTitle: 'Seçili İşler',
    workSub: 'Uçtan uca geliştirdiğim mobil uygulamalar',
    workMore: "Tüm projeler GitHub'da",
    cursorView: 'İncele',
    p1desc: 'Tamamlanan odak oturumlarıyla odanı dekore eden, oyunlaştırılmış bir Pomodoro uygulaması. Çok kanallı ses mikseri, çevrimdışı çalışma ve Firebase ile bulut senkronizasyonu.',
    p2desc: 'Ses kayıtlarını Google Gemini API ile otomatik olarak metne çeviren ve özetleyen iOS uygulaması. SwiftData ile tamamen çevrimdışı erişim. Mezuniyet projesi.',
    p3desc: 'Film izleme listesi uygulaması. Clean Architecture, Repository pattern ve dependency injection; state için Provider, ağ için Dio, senkronizasyon için Firebase.',
    p4desc: 'Harita tabanlı ses keşif uygulaması. Harita, ses kayıt/oynatma, arayüz ve Firebase altyapısıyla bir ayda tasarımdan çalışan ürüne.',

    capsTitle: 'Yetenekler', capsSub: 'Araç kutusu',
    skillCat1: 'Mobil', skillCat2: 'Platform Çerçeveleri', skillCat3: 'Backend & Araçlar', skillCat4: 'Mimari & Dil',

    expTitle: 'Deneyim', expSub: 'Staj ve eğitim',
    e1role: 'Uzun Dönem Yazılım Mühendisliği Stajyeri',
    e1desc: 'Hollanda merkezli bir web uygulaması için otomatik UI testleri ve yazılım kalite süreçlerinde görev aldım.',
    e2role: 'iOS Geliştirici Stajyeri',
    e2desc: "Soundmap'i UIKit, CoreLocation, MapKit, AVFoundation ve Firebase ile uçtan uca geliştirdim; bir ayda tasarımdan çalışan ürüne taşıdım.",
    e3role: 'Flutter Geliştirici Stajyeri',
    e3desc: 'Şirketin ön muhasebe yazılımı için muhasebe terimlerini öğreten Flutter uygulamasını sıfırdan tasarlayıp geliştirdim; kurumsal kimliğe uygun özel bir arayüz uyguladım.',
    eduRole: 'Yazılım Mühendisliği, Lisans', eduOrg: 'Karadeniz Teknik Üniversitesi',
    eduDesc: 'Mobil geliştirme odaklı projeler; mezuniyet projesi SoundNoter.',

    contactEyebrow: 'Bir sonraki projen mi var?',
    contactLine1: 'Birlikte bir şey', contactLine2: 'inşa edelim.',
    contactCta: 'Mail at',
    copyMail: 'Kopyala', copiedMail: 'Kopyalandı ✓',
    footSocial: 'Sosyal', footTime: 'Yerel saat', footCredit: 'Tasarım & kod',
    backTop: 'Başa dön',
  },
  en: {
    title: 'Şahin Şanlı — Mobile Developer',
    metaDesc: 'Şahin Şanlı — software engineer building mobile apps with iOS (Swift) and Flutter.',
    loaderLabel: 'Loading',
    skipLink: 'Skip to content',
    navWork: 'Work', navAbout: 'About', navExperience: 'Experience', navContact: 'Contact',
    navRole: 'Mobile Developer — iOS & Flutter',
    menuOpen: 'Menu', menuClose: 'Close',
    heroRole: 'Software Engineer', heroRole2: 'Mobile — iOS / Flutter',
    heroLoc: 'Based in Türkiye',
    heroAvailable: 'Open to opportunities', heroAvailable2: 'Full-time roles',
    heroIntro: 'I build mobile apps for iOS and Flutter that <em>feel right</em> — from the first idea to a working product.',
    scrollHint: 'Selected work (04)',

    statement: 'I’m a software engineer crafting mobile experiences in Swift and Flutter — obsessed with the <em>details</em> and how every <em>touch</em> feels.',
    aboutLead: 'Software Engineering graduate of Karadeniz Technical University (2026).',
    aboutP1: 'I build mobile apps with Flutter and native iOS (Swift), integrated with Firebase and external APIs. I developed Soundmap end-to-end during my internship — map integration, audio recording/playback and the Firebase backend — and built SoundNoter, an iOS app that transcribes and summarizes voice notes with the Gemini API.',
    aboutP2: 'I work with AI coding agents (Codex, Claude) while owning the architectural, design and quality decisions myself. I’m also deeply interested in bringing AI features into mobile apps.',
    fact1: 'Internships', fact2: 'Mobile apps', fact3: 'Platforms — iOS & Flutter',

    workTitle: 'Selected Work',
    workSub: 'Mobile apps I built end-to-end',
    workMore: 'All projects on GitHub',
    cursorView: 'View',
    p1desc: 'A gamified Pomodoro app that turns finished focus sessions into cozy room decorations. Multi-track ambient mixer, offline-first, cloud sync with Firebase.',
    p2desc: 'An iOS app that transcribes and summarizes voice recordings with the Google Gemini API. Fully offline access with SwiftData. Graduation project.',
    p3desc: 'A movie watchlist app. Clean Architecture, Repository pattern and dependency injection; Provider for state, Dio for networking, Firebase for sync.',
    p4desc: 'A map-based audio discovery app. Maps, audio recording/playback, UI and a Firebase backend — from design to working product in one month.',

    capsTitle: 'Capabilities', capsSub: 'Toolbox',
    skillCat1: 'Mobile', skillCat2: 'Platform Frameworks', skillCat3: 'Backend & Tools', skillCat4: 'Architecture & Languages',

    expTitle: 'Experience', expSub: 'Internships & education',
    e1role: 'Long-Term Software Engineering Intern',
    e1desc: 'Worked on automated UI testing and software quality processes for a Netherlands-based web application.',
    e2role: 'iOS Developer Intern',
    e2desc: 'Built Soundmap end-to-end with UIKit, CoreLocation, MapKit, AVFoundation and Firebase — from design to working product in one month.',
    e3role: 'Flutter Developer Intern',
    e3desc: 'Designed and built, from scratch, a Flutter app teaching accounting terms for the company’s bookkeeping software, with a custom brand-matched UI.',
    eduRole: 'B.Sc. Software Engineering', eduOrg: 'Karadeniz Technical University',
    eduDesc: 'Mobile-focused projects; graduation project SoundNoter.',

    contactEyebrow: 'Got a next project?',
    contactLine1: 'Let’s build', contactLine2: 'something.',
    contactCta: 'Say hello',
    copyMail: 'Copy', copiedMail: 'Copied ✓',
    footSocial: 'Social', footTime: 'Local time', footCredit: 'Design & code',
    backTop: 'Back to top',
  },
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.tr;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = dict[el.getAttribute('data-i18n')];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const v = dict[el.getAttribute('data-i18n-html')];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('[data-lang]').forEach((b) => {
    const on = b.getAttribute('data-lang') === lang;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.title = dict.title;
  const setMeta = (sel, val) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute('content', val);
  };
  setMeta('meta[name="description"]', dict.metaDesc);
  setMeta('meta[property="og:title"]', dict.title);
  setMeta('meta[property="og:description"]', dict.metaDesc);
  setMeta('meta[name="twitter:title"]', dict.title);
  setMeta('meta[name="twitter:description"]', dict.metaDesc);
  try { localStorage.setItem('lang', lang); } catch (e) {}
}

function getInitialLang() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  return saved === 'en' ? 'en' : 'tr';
}

window.I18N = I18N;
window.applyLang = applyLang;
applyLang(getInitialLang());
