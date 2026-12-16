const RECIPIENT_EMAIL = 'ftuna8992@outlook.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

const COPY = {
  tr: {
    navFeatures: 'Özellikler',
    navThemes: 'Temalar',
    navScenery: 'Manzara',
    navCta: 'Erişim iste',
    heroTitle: 'Çalışmaya odaklanın.',
    heroSub: 'Derslerinizi, çalışma sürelerinizi ve sınav tarihlerinizi tek bir sakin alanda tutun. Windows ve iPhone üzerinde birlikte çalışır.',
    timerContinuous: 'Kesintisiz',
    timerPhase: 'Odak, 1. Set',
    timerPause: 'Duraklat',
    timerSkip: 'Atla',
    dockToday: 'Bugün',
    dockCourses: 'İçerik',
    dockInsights: 'İstatistikler',
    featuresTitle: 'Yalnızca gerekliler.',
    featuresSub: 'Kronometre, Pomodoro ve geri sayım tek bir ekranda. Çalıştığınız her oturum ilgili derse ve haftalık hedefinize işlenir.',
    cardCoursesTitle: 'Dersler ve sınavlar.',
    cardCoursesBody: 'Derslerinizi dönem klasörlerinde gruplayın, haftalık saat hedefleri koyun ve yaklaşan sınavlara kaç gün kaldığını görün.',
    cardInsightsTitle: 'Net istatistikler.',
    cardInsightsBody: 'Günlük ve haftalık dağılımı takip edin, dalga grafiğine geçin ve yıl boyu çalışma ritminizi tek bakışta okuyun.',
    cardDesktopTitle: 'Masaüstünde geniş görünüm.',
    cardDesktopBody: 'Bilgisayarda çalışırken günlere ve derslere göre harcadığınız zamanı tek ekranda inceleyin. Yaptığınız her oturum aynı hesapla telefonunuza otomatik olarak aktarılır.',
    themesTitle: 'Beş tema. İki cihazda aynı kalite.',
    themesSub: 'Masaüstü ve iPhone uygulamaları aynı beş tema dilini açık ve koyu görünümle paylaşır. Çalışma ortamınıza göre görünümü tek dokunuşla değiştirin.',
    modeDark: 'Koyu',
    modeLight: 'Açık',
    modeToggleAria: 'Açık ve koyu görünüm arasında geçiş yap',
    sceneryTitle: 'Manzara Modu.',
    scenerySub: 'Tüm kontroller kenara çekilir. Telefonunuz yatayda sakin bir okyanus saatine dönüşür, kaydırdıkça tüm ekranınızı kaplar.',
    sceneryCapPhone: 'iPhone yatay görünüm',
    sceneryCourse: 'Termodinamik',
    sceneryTag: 'Teori',
    accessTitle: 'Erişim isteyin.',
    platformLabel: 'Platform',
    emailLabel: 'E-posta adresiniz',
    emailPlaceholder: 'ad@eposta.com',
    sourceLabel: "studibi'yi nereden duydunuz?",
    sourcePlaceholder: 'Arkadaşım, sosyal medya, web',
    reasonLabel: 'Neden erişim istiyorsunuz?',
    reasonPlaceholder: 'Ders takibi, sınav hazırlığı veya denemek için',
    submitBtn: 'Erişim iste',
    sending: 'Gönderiliyor...',
    invalidPlatform: 'Lütfen en az bir platform seçin.',
    invalidEmail: 'Geçerli bir e-posta adresi girin.',
    invalidSource: "Lütfen studibi'yi nereden duyduğunuzu kısaca yazın.",
    invalidReason: 'Lütfen erişim sebebinizi kısaca yazın.',
    successMsg: 'İsteğiniz alındı. Seçtiğiniz platformlar için erişim bilginiz en kısa sürede e-posta adresinize gönderilecek.',
    mailtoFallback: 'E-posta uygulamanız açıldı. Otomatik açılmadıysa doğrudan gönderebilirsiniz:',
    footerContact: 'İletişim',
    themes: {
      ocean: 'Okyanus',
      classic: 'Klasik',
      forest: 'Orman',
      tropical: 'Tropikal',
      clay: 'Kil',
    },
  },
  en: {
    navFeatures: 'Features',
    navThemes: 'Themes',
    navScenery: 'Scenery',
    navCta: 'Request access',
    heroTitle: 'Focus on what you study.',
    heroSub: 'Keep your courses, study sessions, and exam dates in one calm space. Works together on Windows and iPhone.',
    timerContinuous: 'Continuous',
    timerPhase: 'Focus, Set 1',
    timerPause: 'Pause',
    timerSkip: 'Skip',
    dockToday: 'Today',
    dockCourses: 'Courses',
    dockInsights: 'Insights',
    featuresTitle: 'Only what matters.',
    featuresSub: 'Stopwatch, Pomodoro, and countdown live in one place. Every session saves directly to its course and weekly goal.',
    cardCoursesTitle: 'Courses and exams.',
    cardCoursesBody: 'Group courses into folders, set weekly hour targets, and see how many days remain until your upcoming exams.',
    cardInsightsTitle: 'Clear insights.',
    cardInsightsBody: 'Review daily and weekly breakdowns, switch to the wave graph, and follow your study rhythm across the year.',
    cardDesktopTitle: 'The full picture on desktop.',
    cardDesktopBody: 'Review how your study hours spread across days and courses on a larger screen. Every session stays in sync with your iPhone through the same account.',
    themesTitle: 'Five themes. Same craft on both.',
    themesSub: 'Desktop and iPhone share the same five themes in both light and dark modes. Switch to match your room and lighting with a single tap.',
    modeDark: 'Dark',
    modeLight: 'Light',
    modeToggleAria: 'Switch between light and dark theme mode',
    sceneryTitle: 'Scenery Mode.',
    scenerySub: 'Every control steps aside. Your phone turns into a quiet landscape ocean clock, and expands to fill your entire screen as you scroll.',
    sceneryCapPhone: 'iPhone landscape',
    sceneryCourse: 'Thermodynamics',
    sceneryTag: 'Theory',
    accessTitle: 'Request access.',
    platformLabel: 'Platform',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    sourceLabel: 'Where did you hear about studibi?',
    sourcePlaceholder: 'A friend, social media, web',
    reasonLabel: 'Why would you like access?',
    reasonPlaceholder: 'Course tracking, exam prep, or trying it out',
    submitBtn: 'Request access',
    sending: 'Sending...',
    invalidPlatform: 'Please select at least one platform.',
    invalidEmail: 'Please enter a valid email address.',
    invalidSource: 'Please let us know where you heard about studibi.',
    invalidReason: 'Please briefly share why you would like access.',
    successMsg: 'Request received. Access details for your selected platforms will be sent to your email soon.',
    mailtoFallback: 'Your mail app was opened. If it did not open automatically, email directly:',
    footerContact: 'Contact',
    themes: {
      ocean: 'Ocean',
      classic: 'Classic',
      forest: 'Forest',
      tropical: 'Tropical',
      clay: 'Clay',
    },
  },
};

let currentLang = navigator.language && navigator.language.toLowerCase().startsWith('en') ? 'en' : 'tr';
let currentTheme = 'ocean';
let currentMode = 'dark';

const themeTabs = Array.from(document.querySelectorAll('.theme-tab'));
const langButtons = Array.from(document.querySelectorAll('.lang-btn'));

const heroDesktopImg = document.getElementById('heroDesktopImg');
const featCoursesImg = document.getElementById('featCoursesImg');
const featInsightsImg = document.getElementById('featInsightsImg');
const featDesktopInsightsImg = document.getElementById('featDesktopInsightsImg');
const themeDesktopImg = document.getElementById('themeDesktopImg');
const themePhoneImg = document.getElementById('themePhoneImg');
const themeModeToggle = document.getElementById('themeModeToggle');
const themeModeLabel = document.getElementById('themeModeLabel');

const accessForm = document.getElementById('accessForm');
const platformInputs = Array.from(document.querySelectorAll('#accessForm input[name="platform"]'));
const accessEmail = document.getElementById('accessEmail');
const accessSource = document.getElementById('accessSource');
const accessReason = document.getElementById('accessReason');
const accessSubmit = document.getElementById('accessSubmit');
const accessFeedback = document.getElementById('accessFeedback');

function swapImageSmooth(imgEl, nextSrc) {
  if (!imgEl || imgEl.getAttribute('src') === nextSrc) return;
  const preload = new Image();
  preload.onload = () => {
    imgEl.setAttribute('src', nextSrc);
    imgEl.classList.remove('is-swapping');
  };
  preload.onerror = () => {
    imgEl.setAttribute('src', nextSrc);
    imgEl.classList.remove('is-swapping');
  };
  imgEl.classList.add('is-swapping');
  preload.src = nextSrc;
}

function syncLocalizedImages() {
  const base = `./assets/${currentLang}`;
  if (heroDesktopImg) heroDesktopImg.setAttribute('src', `${base}/desktop-theme-ocean-dark.jpg`);
  if (featCoursesImg) featCoursesImg.setAttribute('src', `${base}/courses.jpg`);
  if (featInsightsImg) featInsightsImg.setAttribute('src', `${base}/insights.jpg`);
  if (featDesktopInsightsImg) featDesktopInsightsImg.setAttribute('src', `${base}/desktop-insights.jpg`);
  updateThemePreview(false);
}

function updateThemePreview(animate = true) {
  const base = `./assets/${currentLang}`;
  const dSrc = `${base}/desktop-theme-${currentTheme}-${currentMode}.jpg`;
  const mSrc = `${base}/theme-${currentTheme}-${currentMode}.jpg`;
  if (animate) {
    swapImageSmooth(themeDesktopImg, dSrc);
    swapImageSmooth(themePhoneImg, mSrc);
  } else {
    if (themeDesktopImg) themeDesktopImg.setAttribute('src', dSrc);
    if (themePhoneImg) themePhoneImg.setAttribute('src', mSrc);
  }

  if (themeModeToggle) {
    const isDark = currentMode === 'dark';
    themeModeToggle.setAttribute('aria-pressed', String(isDark));
    themeModeToggle.setAttribute('aria-label', COPY[currentLang].modeToggleAria);
    if (themeModeLabel) {
      themeModeLabel.textContent = isDark ? COPY[currentLang].modeDark : COPY[currentLang].modeLight;
    }
  }
}

function renderLanguage(lang) {
  currentLang = COPY[lang] ? lang : 'tr';
  const dict = COPY[currentLang];
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  langButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
  });

  themeTabs.forEach((btn) => {
    const name = dict.themes[btn.dataset.theme];
    if (name) btn.textContent = name;
  });

  syncLocalizedImages();
}

function selectTheme(name) {
  if (!COPY[currentLang].themes[name]) return;
  currentTheme = name;
  themeTabs.forEach((btn) => {
    const active = btn.dataset.theme === name;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-checked', String(active));
  });
  updateThemePreview(true);
}

function toggleThemeMode() {
  currentMode = currentMode === 'dark' ? 'light' : 'dark';
  updateThemePreview(true);
}

function showFeedback(kind, message, mailtoHref = '') {
  if (!accessFeedback) return;
  accessFeedback.hidden = false;
  accessFeedback.className = `form-feedback ${kind === 'success' ? 'is-success' : 'is-error'}`;
  accessFeedback.textContent = message;
  if (mailtoHref) {
    accessFeedback.appendChild(document.createTextNode(' '));
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.textContent = RECIPIENT_EMAIL;
    accessFeedback.appendChild(link);
  }
}

function buildMailtoHref(platformsText, email, source, reason) {
  const subject = encodeURIComponent(`Studibi Access Request (${platformsText})`);
  const body = encodeURIComponent(
    `Platform: ${platformsText}\nEmail: ${email}\nWhere they heard about studibi: ${source}\nReason: ${reason}`
  );
  return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

if (accessForm) {
  accessForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dict = COPY[currentLang];
    const selectedPlatforms = platformInputs.filter((inp) => inp.checked).map((inp) => inp.value);
    const email = (accessEmail?.value || '').trim();
    const source = (accessSource?.value || '').trim();
    const reason = (accessReason?.value || '').trim();

    if (selectedPlatforms.length === 0) {
      showFeedback('error', dict.invalidPlatform);
      platformInputs[0]?.focus();
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback('error', dict.invalidEmail);
      accessEmail?.focus();
      return;
    }
    if (source.length < 2) {
      showFeedback('error', dict.invalidSource);
      accessSource?.focus();
      return;
    }
    if (reason.length < 2) {
      showFeedback('error', dict.invalidReason);
      accessReason?.focus();
      return;
    }

    const platformsText = selectedPlatforms.join(', ');
    const mailtoHref = buildMailtoHref(platformsText, email, source, reason);

    if (window.location.protocol === 'file:') {
      window.location.href = mailtoHref;
      showFeedback('success', dict.mailtoFallback, mailtoHref);
      return;
    }

    if (accessSubmit) {
      accessSubmit.disabled = true;
      accessSubmit.textContent = dict.sending;
    }
    if (accessFeedback) accessFeedback.hidden = true;

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          platform: platformsText,
          email,
          heard_from: source,
          reason,
          _subject: `Studibi Access Request (${platformsText})`,
          _template: 'table',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      accessForm.reset();
      if (platformInputs[0]) platformInputs[0].checked = true;
      showFeedback('success', dict.successMsg);
    } catch {
      window.location.href = mailtoHref;
      showFeedback('success', dict.mailtoFallback, mailtoHref);
    } finally {
      if (accessSubmit) {
        accessSubmit.disabled = false;
        accessSubmit.textContent = COPY[currentLang].submitBtn;
      }
    }
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => renderLanguage(btn.dataset.lang));
});

themeTabs.forEach((btn) => {
  btn.addEventListener('click', () => selectTheme(btn.dataset.theme));
});

if (themeModeToggle) {
  themeModeToggle.addEventListener('click', toggleThemeMode);
}

// Scroll-driven Scenery Mode morph: landscape iPhone -> full 100vw x 100vh edge-to-edge screen takeover
(function initSceneryMorph() {
  const header = document.querySelector('.site-header');
  const runway = document.getElementById('scenery');
  const head = document.getElementById('sceneryHead');
  const caption = document.getElementById('sceneryCaption');
  const stage = document.getElementById('sceneryStage');
  const mediaWrap = document.getElementById('sceneryMediaWrap');
  const phoneShell = document.getElementById('sceneryPhoneShell');

  if (!runway || !stage || !mediaWrap || !phoneShell) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let rafId = 0;

  function smoothstep(t) {
    const x = Math.max(0, Math.min(1, t));
    return x * x * (3 - 2 * x);
  }

  function applyProgress() {
    rafId = 0;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 860;

    const phoneW = isMobile ? vw * 0.84 : Math.min(580, vw * 0.44);
    const s0 = Math.max(0.28, Math.min(0.92, phoneW / vw));
    const unscaledH = vw / 2.12;
    const vInset0 = Math.max(0, (vh - unscaledH) / 2);
    const r0 = isMobile ? 36 : Math.round(44 / s0);
    const y0 = isMobile ? 16 : 36;

    phoneShell.style.top = `${vInset0.toFixed(1)}px`;
    phoneShell.style.bottom = `${vInset0.toFixed(1)}px`;
    phoneShell.style.borderRadius = `${r0}px`;

    const rect = runway.getBoundingClientRect();
    const travel = Math.max(1, runway.offsetHeight - vh);
    const raw = Math.max(0, Math.min(1, -rect.top / travel));
    const p = smoothstep((raw - 0.10) / 0.62);

    const scale = s0 + (1 - s0) * p;
    const ty = y0 * (1 - p);
    const vInset = vInset0 * (1 - p);
    const radius = r0 * (1 - p);

    const phoneOpacity = Math.max(0, Math.min(1, 1 - (p - 0.08) / 0.36));
    const headOpacity = Math.max(0, Math.min(1, 1 - p / 0.34));
    const headShift = -26 * Math.min(1, p / 0.34);

    stage.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    mediaWrap.style.clipPath =
      p >= 0.998
        ? 'inset(0px 0px 0px 0px round 0px)'
        : `inset(${vInset.toFixed(1)}px 0px ${vInset.toFixed(1)}px 0px round ${radius.toFixed(1)}px)`;
    phoneShell.style.opacity = phoneOpacity.toFixed(3);

    if (head) {
      head.style.opacity = headOpacity.toFixed(3);
      head.style.transform = `translate3d(0, ${headShift.toFixed(1)}px, 0)`;
    }
    if (caption) {
      caption.style.opacity = headOpacity.toFixed(3);
    }

    if (header) {
      const inRunway = rect.top <= 4 && rect.bottom >= vh - 4;
      const hideAmt = inRunway
        ? smoothstep((p - 0.58) / 0.28) * (1 - smoothstep((raw - 0.90) / 0.09))
        : 0;
      header.style.opacity = (1 - hideAmt).toFixed(3);
      header.style.pointerEvents = hideAmt > 0.7 ? 'none' : '';
    }
  }

  function schedule() {
    if (!rafId) rafId = window.requestAnimationFrame(applyProgress);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  applyProgress();
})();

renderLanguage(currentLang);
selectTheme(currentTheme);
