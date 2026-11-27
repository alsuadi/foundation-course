/* ===== تنقل بين الأقسام ===== */
const sections = document.querySelectorAll('.page-section');
const navItems = document.querySelectorAll('.nav-item');
const sidebar = document.getElementById('sidebar');
const searchInput = document.getElementById('searchInput');

function showSection(id) {
  sections.forEach(sec => sec.classList.toggle('active', sec.id === id));
  navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === '#' + id));
  sidebar.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'auto' });
  history.replaceState(null, '', '#' + id);
}

navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showSection(item.getAttribute('href').slice(1));
  });
});

document.querySelectorAll('a.week-card').forEach(card => {
  card.addEventListener('click', e => {
    e.preventDefault();
    showSection(card.getAttribute('href').slice(1));
  });
});

document.querySelectorAll('a.js-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showSection(link.getAttribute('href').slice(1));
  });
});

// فتح القسم من الرابط
const hash = location.hash.slice(1);
if (hash && document.getElementById(hash)) showSection(hash);
else showSection('home');

/* ===== القائمة في الموبايل ===== */
document.getElementById('menuBtn').addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

/* ===== المظهر الليلي ===== */
const themeBtn = document.getElementById('themeBtn');
const savedTheme = localStorage.getItem('course-theme') || 'light';
document.documentElement.dataset.theme = savedTheme;
updateThemeIcon();

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('course-theme', next);
  updateThemeIcon();
});

function updateThemeIcon() {
  themeBtn.textContent = document.documentElement.dataset.theme === 'light' ? '🌙' : '☀️';
}

/* ===== حفظ التقدّم ===== */
const checks = document.querySelectorAll('input[data-progress]');
const progressBar = document.getElementById('progressBar');
const progressLabel = document.getElementById('progressLabel');

checks.forEach(box => {
  const key = 'progress-' + box.dataset.progress;
  box.checked = localStorage.getItem(key) === '1';
  markLabel(box);

  box.addEventListener('change', () => {
    localStorage.setItem(key, box.checked ? '1' : '0');
    markLabel(box);
    updateProgress();
  });
});

function markLabel(box) {
  box.closest('.check').classList.toggle('done', box.checked);
}

function updateProgress() {
  const done = [...checks].filter(c => c.checked).length;
  const pct = Math.round((done / checks.length) * 100);
  progressBar.style.width = pct + '%';
  progressLabel.textContent = pct === 100
    ? '🎉 100% — مبروك، خلصت الكورس!'
    : pct === 0
      ? '0% — ابدأ الدرس الأول 🚀'
      : `${pct}% — أنجزت ${done} من ${checks.length}`;
}
updateProgress();

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm('متأكد إنك عايز تمسح كل التقدّم؟')) return;
  checks.forEach(box => {
    box.checked = false;
    markLabel(box);
    localStorage.removeItem('progress-' + box.dataset.progress);
  });
  updateProgress();
});

/* ===== نسخ الكود ===== */
document.querySelectorAll('pre').forEach(pre => {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.type = 'button';
  btn.textContent = 'نسخ';
  btn.addEventListener('click', async () => {
    const text = pre.querySelector('code').innerText;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast('تم النسخ ✅');
  });
  pre.appendChild(btn);
});

const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
}

/* ===== البحث في الدروس ===== */
searchInput.addEventListener('input', () => {
  const term = searchInput.value.trim().toLowerCase();
  const lessons = document.querySelectorAll('.lesson');
  let visible = 0;

  lessons.forEach(lesson => {
    const match = lesson.textContent.toLowerCase().includes(term);
    lesson.classList.toggle('hidden', term !== '' && !match);
    if (match && term !== '') {
      lesson.open = true;
      visible++;
    }
  });

  let noResult = document.getElementById('noResult');
  if (term !== '' && visible === 0) {
    if (!noResult) {
      noResult = document.createElement('div');
      noResult.id = 'noResult';
      noResult.className = 'no-result';
      noResult.textContent = 'مفيش نتيجة للبحث ده 🤔 — جرّب كلمة تانية.';
      document.querySelector('.content').appendChild(noResult);
    }
    noResult.style.display = 'block';
  } else if (noResult) {
    noResult.style.display = 'none';
  }
});

/* ===== خانة «اسألني» ===== */
const askPanel = document.getElementById('askPanel');
const askOverlay = document.getElementById('askOverlay');
const askText = document.getElementById('askText');
const askContext = document.getElementById('askContext');
const askHistory = document.getElementById('askHistory');
const historyLabel = document.getElementById('historyLabel');

const sectionNames = {
  home: 'البداية',
  ideas: 'أفكار الفهم',
  week1: 'الأسبوع 1 — HTML + CSS',
  week2: 'الأسبوع 2 — JavaScript',
  week3: 'الأسبوع 3 — Python',
  week4: 'الأسبوع 4 — أمن + تصميم',
  exercises: 'التمارين',
  ask: 'خانة اسألني',
  next: 'الخطوة التالية'
};

function currentContext() {
  const active = document.querySelector('.page-section.active');
  const secName = sectionNames[active?.id] || 'الكورس';
  const openLesson = active?.querySelector('details.lesson[open] > summary');
  const lesson = openLesson ? ' — ' + openLesson.textContent.trim() : '';
  return `${secName}${lesson}`;
}

function openAsk() {
  askContext.textContent = '📍 سياقك الحالي: ' + currentContext();
  if (!askText.value.trim()) askText.value = localStorage.getItem('ask-draft') || '';
  askPanel.classList.add('open');
  askOverlay.classList.add('show');
  renderHistory();
  renderReply();
  setTimeout(() => askText.focus(), 0);
}

function closeAsk() {
  askPanel.classList.remove('open');
  askOverlay.classList.remove('show');
}

document.getElementById('askFab').addEventListener('click', openAsk);
document.getElementById('openAskFromSection').addEventListener('click', openAsk);
document.getElementById('closeAsk').addEventListener('click', closeAsk);
askOverlay.addEventListener('click', closeAsk);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAsk(); });

// حفظ الرسالة ليا — من غير إجابات جاهزة
askText.addEventListener('input', () => {
  localStorage.setItem('ask-draft', askText.value);
});

document.getElementById('saveQuestion').addEventListener('click', () => {
  const q = askText.value.trim();
  if (!q) { showToast('اكتب سؤالك أول ✍️'); askText.focus(); return; }

  const context = currentContext();
  const msg = { text: q, context, at: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) };
  localStorage.setItem('ask-draft', JSON.stringify(msg));
  const history = JSON.parse(localStorage.getItem('ask-history') || '[]');
  history.unshift(msg);
  localStorage.setItem('ask-history', JSON.stringify(history.slice(0, 10)));
  localStorage.removeItem('ask-reply');
  renderHistory();
  renderReply();
  showToast('اتحفظت 💾 — قول هنا: سؤالي في الموقع');
});

document.getElementById('clearQuestion').addEventListener('click', () => {
  askText.value = '';
  localStorage.removeItem('ask-draft');
  askText.focus();
});

// ردي عليك — بيظهر هنا لما أرد في المحادثة
function renderReply() {
  const reply = localStorage.getItem('ask-reply');
  const box = document.getElementById('askReply');
  const body = document.getElementById('askReplyBody');
  box.hidden = !reply;
  if (reply) body.textContent = reply;
}

// مساعدتي أقرأ الصندوق وأكتب فيه ردي
window.__askbox = {
  getMessage: () => {
    const raw = localStorage.getItem('ask-draft');
    if (!raw) return null;
    try { const v = JSON.parse(raw); return typeof v === 'object' && v.text ? v : { text: raw, context: currentContext() }; }
    catch { return { text: raw, context: currentContext() }; }
  },
  getHistory: () => JSON.parse(localStorage.getItem('ask-history') || '[]'),
  setReply: (text) => {
    localStorage.setItem('ask-reply', text);
    renderReply();
    return 'رد اتحفظ';
  },
  clearAll: () => {
    ['ask-draft', 'ask-history', 'ask-reply'].forEach(k => localStorage.removeItem(k));
    askText.value = '';
    renderHistory();
    renderReply();
    return 'اتمسح';
  }
};


function renderHistory() {
  const history = JSON.parse(localStorage.getItem('ask-history') || '[]');
  historyLabel.style.display = history.length ? 'block' : 'none';
  askHistory.innerHTML = '';
  history.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'ask-history-item';
    div.innerHTML = `<span>${escapeHtml(item.text)}</span><small>${escapeHtml(item.at || '')}</small>`;
    div.addEventListener('click', () => {
      askText.value = item.text;
      askText.focus();
    });
    askHistory.appendChild(div);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ===== تمييز القسم النشط أثناء السكرول ===== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !searchInput.value.trim()) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.25 });

sections.forEach(sec => observer.observe(sec));
