/* ===== تنقل بين الأقسام ===== */
const sections = document.querySelectorAll('.page-section');
const navItems = document.querySelectorAll('.nav-item');
const sidebar = document.getElementById('sidebar');
const searchInput = document.getElementById('searchInput');

function showSection(id) {
  sections.forEach(sec => sec.classList.toggle('active', sec.id === id));
  navItems.forEach(item => item.classList.toggle('active', item.getAttribute('href') === '#' + id));
  closeSidebarMenu();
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
const sidebarOverlay = document.getElementById('sidebarOverlay');
function closeSidebarMenu() {
  sidebar.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('show');
}
document.getElementById('menuBtn').addEventListener('click', () => {
  const open = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', open);
  sidebarOverlay?.classList.toggle('show', open);
});
document.getElementById('closeSidebar')?.addEventListener('click', closeSidebarMenu);
sidebarOverlay?.addEventListener('click', closeSidebarMenu);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSidebarMenu(); });

/* ===== الجداول: تسمح بالسحب أفقيًا في الموبايل ===== */
document.querySelectorAll('.lesson-body table').forEach(t => {
  const wrap = document.createElement('div');
  wrap.className = 'table-scroll';
  t.parentNode.insertBefore(wrap, t);
  wrap.appendChild(t);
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

/* ===== خطة السنة: 12 شهر × 4 دروس ===== */
const yearPlan = [
  {
    n: 1, icon: '🧱', title: 'أساسيات الويب', file: '../month-01-web-foundations/LESSON.md',
    goal: 'هتبني صفحة حقيقية بـ HTML دلالي وCSS متجاوب، وتفهم إزاي المتصفح يقرأ كودك.',
    project: 'صفحة تعريفية متجاوبة + نموذج تواصل (Contact Form).',
    lessons: [
      { t: 'HTML دلالي: كل حاجة في مكانها', d: 'بدل ما تستخدم <div> لكل حاجة، قول للمتصفح «ده رأس» و«ده محتوى» و«ده تذييل». كده شاشات القراءة والـ SEO تفهم صفحتك.', c: '<header>شريط الموقع</header>\n<main>المحتوى الأساسي</main>\n<footer>حقوق النشر</footer>', tip: '💡 لو شيلت الـ CSS، الصفحة لسه مفهومة؟ يبقى الـ HTML دلالي صح.' },
      { t: 'النماذج: اسأل المستخدم بوضوح', d: 'الـ form هو وسيلة الكلام بين المستخدم والموقع. كل حقل لازم له <label> مربوط بـ id عشان المستخدم يعرف بيكتب إيه — حتى لو كان مش بيشوف الشاشة.', c: '<form>\n  <label for="name">اسمك</label>\n  <input id="name" name="name" required>\n  <button>إرسال</button>\n</form>', tip: '💡 required معناها «المتصفح هيمنع الإرسال الفاضي» من غير أي JavaScript.' },
      { t: 'الوصولية: مش كل الناس زي بعض', d: 'صورة من غير alt كأنها مش موجودة لشخص أعمى. وزر بـ نص فاضي مش هيترجم. الوصولية مش «زيادة»، هي إن كل واحد يقدر يستخدم شغلك.', c: '<img src="logo.png" alt="شعار الشركة">\n<button aria-label="إغلاق النافذة">✕</button>', tip: '💡 جرّب تفتح الموقع بـ Tab بس من غير ماوس — هتعرف فورًا إن كان فيه حاجة ناقصة.' },
      { t: 'CSS متجاوب: مقاس واحد مش كفاية', d: 'الناس هتفتح شغلك في موبايل ولابتوب وتابلوت. الـ media query بيقول: «لو الشاشة صغيرة، رتّب الحاجات تحت بعض».', c: '.cards { display: grid; grid-template-columns: repeat(3, 1fr); }\n@media (max-width: 700px) {\n  .cards { grid-template-columns: 1fr; }\n}', tip: '💡 ابدأ بالموبايل أولًا — أسهل من إنك تحذف تصميم كبير.' }
    ]
  },
  {
    n: 2, icon: '⚡', title: 'تعميق JavaScript', file: '../month-02-javascript-depth/LESSON.md',
    goal: 'هتحوّل الصفحة الثابتة لتطبيق يتفاعل: أحداث، DOM، طلبات من الشبكة، ووحدات منظّمة.',
    project: 'To-Do List بيحفظ المهام في localStorage ويتعامل مع أحداث المستخدم.',
    lessons: [
      { t: 'DOM: الكود بيكلّم الصفحة', d: 'الـ DOM هو تمثيل الصفحة جوّه JavaScript. تقدر تقرأ نص، تضيف عنصر، أو تغيّر لون — كل ده بـ querySelector و نص أوضح من innerHTML.', c: 'const title = document.querySelector("h1");\ntitle.textContent = "أهلاً بيك";', tip: '💡 استخدم textContent للمحتوى البشري — innerHTML ممكن يفتح باب XSS.' },
      { t: 'الأحداث: اسمع المستخدم', d: 'الزرار ما بيعمل حاجة لوحده. لازم تقول له «لما ضغط أعمل كذا». addEventListener هو السؤال اللي بيستنى الإجابة.', c: 'btn.addEventListener("click", () => {\n  console.log("ضغطت الزرار");\n});', tip: '💡 لو الكود مش شغال، جرّب console.log جوّه الدالة — هتعرف وصل لها ولا لا.' },
      { t: 'Async / fetch: انتظار من غير تجميد', d: 'لما تطلب بيانات من سيرفر، الكود يحتاج وقت. async/await بيخليك تكتب الكود كأنه خطوات عادية وهو في الحقيقة بيتنفس مع الشبكة.', c: 'async function load() {\n  const r = await fetch("/data.json");\n  const data = await r.json();\n  console.log(data);\n}', tip: '💡 دايماً حط try/catch حوالين fetch — الشبكة ممكن تفشل.' },
      { t: 'Modules: قسّم الملف الكبير', d: 'لما الملف يكبر، قسّمه لملفات صغيرة كل واحد مسؤول عن حاجة. export يطلّع، import يجيب.', c: '// utils.js\nexport const greet = n => `أهلاً ${n}`;\n// app.js\nimport { greet } from "./utils.js";', tip: '💡 لو فتحت الملف بـ file:// وimport مش شغال، شغّل سيرفر محلي Simple Server.' }
    ]
  },
  {
    n: 3, icon: '🛠️', title: 'أدوات المطوّر', file: '../month-03-developer-tools/LESSON.md',
    goal: 'هتتعلّم سطر الأوامر وGit وGitHub وتصحيح الأخطاء — الأدوات اللي بيستخدموها كل المبرمجين.',
    project: 'رفع أول مشروع على GitHub وتفعيل GitHub Pages بنفسك.',
    lessons: [
      { t: 'سطر الأوامر: تحرّك بسرعة', d: 'الـ terminal مش وحش؛ هو مجرد طريقة تانية تتكلّم مع الكمبيوتر. cd تروح لمجلد، ls تعرض المحتوى، mkdir تعمل مجلد جديد.', c: 'cd projects\nmkdir my-site\nls', tip: '💡 لو ضعت، اكتب pwd عشان تعرف إنت واقف فين.' },
      { t: 'Git: أرشيف ذكي لمشروعك', d: 'Git بيحفظ «لحظات» لمشروعك ترجع لها لو حصل خطأ. add يختار الملفات، commit يسجّل اللحظة.', c: 'git init\ngit add .\ngit commit -m "أول نسخة من الموقع"', tip: '💡 اكتب commit رسالة مفهومة — أنت اللي هتقرأها بعد شهر.' },
      { t: 'GitHub: انشر شغلك للعالم', d: 'GitHub هو بيت الكود على الإنترنت. remote يربط جهازك بالسحابة، push يرفع، وPages ينشر موقعك مجانًا.', c: 'git remote add origin https://github.com/USER/REPO.git\ngit push -u origin main', tip: '💡 كل تعديل تكتبه لازم تعمل «Commit → Push»؛ لو نسيت الـ Push هتلاقي الموقع القديم.' },
      { t: 'تصحيح الأخطاء: كن بوليس', d: 'الخطأ مش عدو، هو دليل. Console بيقول لك إيه حصل، و breakpoint بيوقّف الكود في نص الطريق عشان تشوف المتغيرات.', c: 'console.log("القيمة:", value);\nconsole.error("غلط هنا");', tip: '💡 اقرأ أول سطر في رسالة الخطأ غالبًا هو السبب الحقيقي.' }
    ]
  },
  {
    n: 4, icon: '🐍', title: 'تعميق Python', file: '../month-04-python-depth/LESSON.md',
    goal: 'هترتّب كودك بـ classes، وتقرأ وتكتب ملفات، وتتعامل مع الأخطاء بذكاء بدل ما البرنامج يقع.',
    project: 'دفتر ملاحظات بيحفظ المهام في CSV ويعرضها فيTerminal.',
    lessons: [
      { t: 'Classes والكائنات: قالب للبيانات', d: 'الـ class هو قالب، والكائن هو نسخة منه. زي ما عندك «كراسة» قالب، وكل كراسة بتاع دورة مختلفة.', c: 'class Task:\n    def __init__(self, title):\n        self.title = title\n        self.done = False', tip: '💡 self معناها «النسخة دي بالذات» مش الكل.' },
      { t: 'الملفات: اقرأ واكتب', d: 'with open بتفتح الملف وتقفله لوحدها حتى لو حصل خطأ. ده أنظف من إنك تفتح وتنسى القفل.', c: 'with open("tasks.txt", "a", encoding="utf-8") as f:\n    f.write("مهمة جديدة\\n")', tip: '💡 دايماً اكتب encoding="utf-8" عشان العربي ما يخربش.' },
      { t: 'الأخطاء: توقّعها قبل ما تقع', d: 'try/except في حالة حاجة غلط. بدل ما البرنامج يتوقف فجأة، تقول له «جرّب، لو حصل كده اعمل كذا».', c: 'try:\n    n = int(input("رقم: "))\nexcept ValueError:\n    print("اكتب رقم صح يا باشا")', tip: '💡 خطأ واضح للمستخدم أحسن من شاشة حمراء طويلة.' },
      { t: 'البيئة الافتراضية: كل مشروع وحده', d: 'venv بيعزل المكتبات عن بعض. لو مشروع بيستخدم نسخة قديمة ومشروع تاني نسخة جديدة، ما هيحصلش تضارب.', c: 'python -m venv .venv\n.venv\\Scripts\\activate\npip install pandas', tip: '💡 لو pip مش شغال، غالبًا نسيت تفعّل الـ venv.' }
    ]
  },
  {
    n: 5, icon: '📊', title: 'تحليل البيانات', file: '../month-05-data-analysis/LESSON.md',
    goal: 'هتقرأ جداول CSV وتنظّفها وتحسب منها أرقام وترسمها — نفس الشغل اللي بيبدأ بيه تحليل البيانات.',
    project: 'لوحة مبيعات بسيطة: جدول + رسم بياني + خلاصة بالكلمات.',
    lessons: [
      { t: 'pandas: الجدول بيتكلّم', d: 'الـ DataFrame هو جدول Excel داخل Python. صفوف وأعمدة، وتقدر تسأله أسئلة بسطر واحد.', c: 'import pandas as pd\ndf = pd.read_csv("sales.csv")\nprint(df.head())', tip: '💡 head() بتعرض أول 5 صفوف — كافية تعرف شكل البيانات.' },
      { t: 'تنظيف البيانات: شيل التراب', d: 'بيانات حقيقية فيها فراغات وقيم ناقصة. dropna تشيل الصف الفاضي، fillna تحط بديل.', c: 'df = df.dropna()\ndf["profit"] = df["profit"].fillna(0)', tip: '💡 قبل التنظيف اعرف إيه معنى الفراغ — أحيانًا نفسه بيانات مهمة.' },
      { t: 'groupby: اجمع على حسب', d: 'عايز تعرف مبيعات كل شهر؟ groupby يجمّع الصفوف اللي ليها نفس القيمة ويحسب لك المجموع.', c: 'monthly = df.groupby("month")["sales"].sum()\nprint(monthly)', tip: '💡 جرّب .mean() و .count() بدل .sum().' },
      { t: 'الرسم: خلّي الرقم يتشاف', d: 'الرسم البياني يوصل فكرة أسرع من جدول طويل. matplotlib يرسم خط أو أعمدة بسطرين.', c: 'import matplotlib.pyplot as plt\nmonthly.plot(kind="bar")\nplt.show()', tip: '💡 حط عنوان للمحورين — الرسم من غير عنوان مش مفهوم.' }
    ]
  },
  {
    n: 6, icon: '🗄️', title: 'قواعد البيانات', file: '../month-06-databases/LESSON.md',
    goal: 'هتتعلّم SQL وSQLite وتصمم جداول مترابطة وتعمل CRUD حقيقي على بياناتك.',
    project: 'تطبيق مصاريف بيضيف/يعدّل/يمسح من قاعدة بيانات SQLite.',
    lessons: [
      { t: 'CREATE وINSERT: ابنِ الجدول', d: 'الجدول هو عبارة عن أعمدة ليها أنواع. CREATE TABLE بينشئه، وINSERT بيحط صف جديد.', c: 'CREATE TABLE tasks (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL\n);\nINSERT INTO tasks(title) VALUES ("اشترى لبن");', tip: '💡 PRIMARY KEY معناها معرّف فريد لكل صف — زي رقم الطلب.' },
      { t: 'SELECT: اسأل قاعدتك', d: 'SELECT هو السؤال: «هاتلي إيه؟ ومنين؟ وبشرط إيه؟». WHERE يصفّي، وORDER BY يرتّب.', c: 'SELECT title FROM tasks\nWHERE id > 2\nORDER BY title;', tip: '💡 جرّب SELECT * في البداية، وبعدين قلّل الأعمدة.' },
      { t: 'UPDATE وDELETE: عدّل وامسح', d: 'تعديل و مسح لازم يكونوا بحيث مفيش حاجة تغلط. WHERE هنا مهم جدًا — من غيره هتعدّل كل الجدول.', c: 'UPDATE tasks SET title="اشترى عصير" WHERE id=1;\nDELETE FROM tasks WHERE id=3;', tip: '💡 قبل DELETE اكتب SELECT بنفس الـ WHERE عشان تتأكد.' },
      { t: 'JOIN: اربط الجداول', d: 'لو عندك جدول عملاء وجدول طلبات، JOIN يجمعهم في سؤال واحد بشرط الارتباط.', c: 'SELECT c.name, o.total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id;', tip: '💡 تخيّل JOIN زي إنك بتقارن دفترين بالاسم.' }
    ]
  },
  {
    n: 7, icon: '🌐', title: 'تطبيقات الويب', file: '../month-07-web-apps/LESSON.md',
    goal: 'هتبني سيرفر صغير يقدّم صفحات ويتكلّم مع JavaScript عبر REST API وJSON.',
    project: 'Backend بسيط لتطبيق المهام: GET/POST/DELETE على بيانات حقيقية.',
    lessons: [
      { t: 'سيرفر صغير يردّ', d: 'السيرفر هو «مطعم» بيستقبل الطلبات ويردّ بأطباق. Flask أو Express بيخلّي أول ردّ لك في سطرين.', c: 'from flask import Flask\napp = Flask(__name__)\n@app.get("/")\ndef home(): return "أهلاً من السيرفر"', tip: '💡 شغّل السيرفر وافتح localhost:5000 في المتصفح.' },
      { t: 'REST: كلام منظّم', d: 'GET هات، POST أضف، PUT عدّل، DELETE امسح. كل فعل له «فعل» واضح — زي ما بتقول للنادل.', c: '@app.get("/tasks")\ndef all_tasks(): return {"tasks": []}\n@app.post("/tasks")\ndef add_task(): return {"ok": True}', tip: '💡 لو الردّ فيه حالة 404، راجع المسار والطريقة مع بعض.' },
      { t: 'JSON: لغة الكلام', d: 'الـ JSON هو نص منظّم بيتبادلوه المتصفح والسيرفر. شكله زي قاموس Python بس بمفتاحات بين أقواس.', c: '{"title": "مهمة", "done": false, "id": 1}', tip: '💡 JSON مفيهش تعليقات — لو حطّيت // هيفشل.' },
      { t: 'ملفات ثابتة: CSS وJS للمتصفح', d: 'السيرفر مش بيردّ بس بيانات؛ بيقدّم كمان الصور والـ CSS والـ JS من مجلد static.', c: 'from flask import send_from_directory\n@app.get("/static/<path:f>")\ndef static(f): return send_from_directory("static", f)', tip: '💡 راجع مسار الملف بالظبط — أخطر خطأ هو uppercase/lowercase.' }
    ]
  },
  {
    n: 8, icon: '🛡️', title: 'الأمن السيبراني', file: '../month-08-security/LESSON.md',
    goal: 'هتشوف أشهر ثغرات الويب بعين المهاجم، وتعرف تمنعها في كودك قبل ما ينشر.',
    project: 'مراجعة أمنية لتطبيق المهام اللي عملته + تقرير بالثغرات اللي اتصلّحت.',
    lessons: [
      { t: 'XSS: كلام المستخدم يبقى كود', d: 'لو حطّيت تعليق المستخدم جوّه innerHTML، ممكن يكتب سكربت. استخدم textContent عشان يظهر كنص بس.', c: '// ❌ خطر\ndiv.innerHTML = comment;\n// ✅ آمن\ndiv.textContent = comment;', tip: '💡 القاعدة: أي حاجة جاية من المستخدم اعتبرها مشabelle موثوقة.' },
      { t: 'SQLi: حقنة في الاستعلام', d: 'لو بنيت SQL بـ concatenation، المستخدم يقدر يغيّر معنى السؤال. استخدم placeholders.', c: '# ❌ خطر\ncur.execute(f"SELECT * FROM users WHERE name=\'{n}\'")\n# ✅ آمن\ncur.execute("SELECT * FROM users WHERE name=?", (n,))', tip: '💡 Parametrized query بيخلي البيانات بيانات مش أوامر.' },
      { t: 'كلمات المرور: ما تحفظهاش عادية', d: 'تخزين كلمة المرور كنص يعني لو اتسرب الجدول كل الكلمات اتسربت. اعمل hash بـ bcrypt مع salt.', c: 'from bcrypt import hashpw, gensalt, checkpw\nh = hashpw(passwd.encode(), gensalt())\nok = checkpw(passwd.encode(), h)', tip: '💡 ولا تستخدم MD5/SHA1 لكلمات المرور — قديم ومكسور.' },
      { t: 'الأسرار وHTTPS', d: 'مفتاح API أو كلمة قاعدة بيانات ما يتكتبوش داخل الكود المنشور. حطّهم في متغيرات بيئة، واستخدم HTTPS.', c: 'import os\nkey = os.environ["API_KEY"]', tip: '💡 لو رفعت سِرّ على GitHub، غيّره فورًا — الـ history بيفضل محفوظ.' }
    ]
  },
  {
    n: 9, icon: '🎨', title: 'التصميم وتجربة المستخدم', file: '../month-09-design/LESSON.md',
    goal: 'هتصمّم واجهة سهلة ومريحة: ألوان وخطوط وتباعد، Figma، ونظام تصميم متسق.',
    project: 'تصميم كامل للوحة مشروعك في Figma + تحويله لـ CSS.',
    lessons: [
      { t: 'UX قبل UI: فكّر في المستخدم', d: 'التصميم مش «شكل حلو» بس؛ هو «قدر يوصل لهدفه في أقل خطوات؟». اسأل: إيه أول حاجة هيشوفها؟ وإيه اللي هيضايقه؟', c: '1. هدف واضح\n2. أقل عدد نقرات\n3. رسالة خطأ مفهومة', tip: '💡 اعمل اختبار بسيط: خلّي حد يستخدم شغلك من غير شرح.' },
      { t: 'ألوان وخطوط وتباعد', d: '3 ألوان تكفي: أساسي، نصي، وتنبيه. والـ spacing المنتظم بيخلي العين ترتاح أكتر من الزخرفة.', c: ':root {\n  --primary: #2563eb;\n  --muted: #64748b;\n  --gap: 12px;\n}', tip: '💡 التباين (contrast) أهم من اللون نفسه — النص لازم يتقرأ.' },
      { t: 'Figma: ارسم قبل ما تكتب', d: 'الـ frame هو الصفحة، والـ component هو حاجة بتتكرر (زي الزرار). تعديل الـ component بيعدّل كل النسخ.', c: 'Frame → Components → Instance\nزرار واحد → 20 نسخة → تعديل واحد', tip: '💡 ابدأ بـ wireframe بسيط بالرمادي قبل الألوان.' },
      { t: 'Design System + وصولية', d: 'نظام التصميم بيوحّد الألوان والخطوط والأزرار. والوصولية معناها إن التصميم يشتغل مع الجميع، حتى لو استخدم Tab بس.', c: ':focus-visible {\n  outline: 3px solid var(--primary);\n}', tip: '💡 لو مفيش focus واضح، المستخدم التائه مش هيعرف هو واقف فين.' }
    ]
  },
  {
    n: 10, icon: '🧩', title: 'مشاريع متكاملة (1)', file: '../month-10-projects-1/LESSON.md',
    goal: 'هتربط كل اللي تعلّمته في مشاريع حقيقية: بورتفوليو، To-Do بخلفية، ولوحة بيانات.',
    project: 'بورتفوليو كامل فيه 3 مشاريع شغالة + README واضح.',
    lessons: [
      { t: 'موقع البورتفوليو', d: 'ده «واجهتك» للموظفين. صفحة بسيطة: من إنت، إيه اللي عملته، وإزاي تتواصل معاك. صدق أهم من المبالغة.', c: '<section id="projects">\n  <h2>مشاريعي</h2>\n  <article>To-Do List + رابط مباشر</article>\n</section>', tip: '💡 رابط شغال أحسن من 10 صور سكون شوت.' },
      { t: 'To-Do بـ backend', d: 'النسخة الجديدة بتحفظ في قاعدة بيانات بدل localStorage. يعني مهامك تفضل موجودة حتى لو غيّرت جهاز.', c: 'async function load() {\n  const r = await fetch("/api/tasks");\n  render(await r.json());\n}', tip: '💡 ابدأ بالـ GET قبل الـ POST — لازم تشوف البيانات الأول.' },
      { t: 'لوحة البيانات', d: 'اجمع اللي تعلّمته في pandas وارسمه على ويب. CSV بيتقرأ، يتنظّف، ويتحول لرسم في الصفحة.', c: 'df = pd.read_csv("sales.csv")\nsummary = df.groupby("month").sales.sum()\nsummary.to_json("data.json")', tip: '💡 حط تاريخ آخر تحديث عشان تعرف البيانات قديمة ولا لا.' },
      { t: 'دمج المهارات', d: 'HTML للهيكل، CSS للشكل، JS للتفاعل، Python للبيانات، SQL للتخزين، وأمن في كل طبقة. ده هو «Full Stack» ببساطة.', c: 'HTML/CSS → JS → API → Python → SQL', tip: '💡 اكتب README يشرح إزاي تشغّل المشروع من الصفر.' }
    ]
  },
  {
    n: 11, icon: '🚀', title: 'مشروع كامل ونشر', file: '../month-11-projects-2/LESSON.md',
    goal: 'هتبني تطبيق متكامل فيه تسجيل دخول وقاعدة بيانات ونشر حقيقي على الإنترنت مع اختبارات بسيطة.',
    project: 'تطبيق Full Stack منشور: مستخدم يسجّل، يدخل، ويستخدم بياناته.',
    lessons: [
      { t: 'واجهة تتكلّم مع API', d: 'الواجهة بترسل طلب والسيرفر يردّ بـ JSON. رتّب الكود بحيث أي تغيير في الردّ ما يكسرش الصفحة.', c: 'const res = await fetch("/api/me");\nif (!res.ok) throw new Error("فشل التحميل");\nconst me = await res.json();', tip: '💡 تعامل معState «تحميل» و«فشل» مش بس النجاح.' },
      { t: 'تسجيل الدخول والجلسات', d: 'username و password مش كفاية؛ لازم session أو token يعرف السيرفر مين بيكلّمه في كل طلب.', c: 'POST /login → set-cookie: session=...\nGET /me → يقرأ الكوكي ويردّ بالمستخدم', tip: '💡 الكوكي لازم HttpOnly وSecure عشان JS ما يقرأهوش.' },
      { t: 'النشر على الإنترنت', d: 'بعد ما شغلك اشتغل عندك، انشره. GitHub Pages للواجهات الثابتة، وRender/Railway للسيرفر وقاعدة البيانات.', c: 'git push → Deploy على Render\nالرابط الحقيقي = أول اختبار للمستخدم', tip: '💡 افتح الرابط من موبايلك قبل ما تبعت لأي حد.' },
      { t: 'CI بسيط بـ GitHub Actions', d: 'كل ما تعمل push، سكربت يفحص كودك تلقائيًا. ده «اختبار آلي» بيمنعك تنزل نسخة مكسورة.', c: 'name: test\non: [push]\njobs: test:\n  runs-on: ubuntu-latest\n  steps: [uses: actions/checkout@v4]', tip: '💡 ابدأ بفحص بسيط (python -m compileall) وبعدين كبّر.' }
    ]
  },
  {
    n: 12, icon: '🏁', title: 'راجع وتخصّص', file: '../month-12-specialize/LESSON.md',
    goal: 'هتراجع السنة كلها، تختار مسارك، تبني بورتفوليو نهائي، وتستعد لأول مقابلة.',
    project: 'خطة 3 شهور تالية + بورتفوليو جاهز + إجابات مقابلة متمارسة.',
    lessons: [
      { t: 'مراجعة السنة في خريطة واحدة', d: 'HTML/CSS → JS → Git → Python → بيانات → SQL → API → أمن → تصميم → مشاريع. اكتب قدام كل حاجة «أنا أعمل إيه؟» من غير ما ترجع للملفات.', c: '-html + css + js + git + python + pandas + sql + api + security + design', tip: '💡 اللي ما تقدرش تشرحه بكلماتك، أعد قراءته.' },
      { t: 'اختار مسارك', d: 'ويب (React/Next)، بيانات وAI، أمن، أو تصميم. ما تختارش «كلهم»؛ اختار واحد تبدأ بيه 3 شهور وبعدين تروح التاني.', c: 'ويب: React + APIs\nبيانات: sklearn + SQL متقدم\nأمن: Linux + شبكات\nتصميم: Figma + Design Systems', tip: '💡 جرّب كل مسار أسبوع قبل ما تختار.' },
      { t: 'بورتفوليو يشتغل', d: '٣ مشاريع بس مفهومة أحسن من ١٠ مشاريع ناقصة. لكل مشروع: مشكلة، حل، صورة، رابط، وإيه تعلّمته.', c: '## المشروع\n- المشكلة:\n- الحل:\n- الرابط:\n- اللي تعلّمته:', tip: '💡 اطلب من حد غريب يفتح البورتفوليو ويقولك إيه فاهم.' },
      { t: 'أول مقابلة', d: 'المقابلة مش امتحان حفظ؛ هي كلام عن تفكيرك. تدرّب على «احكِلي عن مشكلة واجهتك وإزاي حلّيتها».', c: 'الموقف → المشكلة → خطواتك → النتيجة → إيه تعلّمته', tip: '💡 قول «ما كنتش عارف، ودورت وإزاي وصلت» — دي إجابة صادقة وقوية.' }
    ]
  }
];

// 4 دروس إضافية لكل شهر — 96 درس في المجموع
const extraLessons = {
  1: [
    { t: 'Flexbox: رتّب في سطر واحد', d: 'لما تزعق «حطّ دول جنب بعض» أو «وزّع المسافة بينهم»، Flexbox هو الإجابة. الباب الأساسي: display:flex على الأب، وبعدين justify-content وalign-items.', c: '.row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }', tip: '💡 جرّب تغيير justify-content إلى center / space-around وشوف الفرق فورًا.' },
    { t: 'CSS Grid: شبكة من صفوف وأعمدة', d: 'Grid أكبر من Flexbox: بتتحكّم في صفوف وأعمدة مع بعض. ممتاز للبطاقات والـ dashboard. تخيّل جدول Excel جوّه الصفحة.', c: '.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }', tip: '💡 1fr معناها «جزء متساوي من المساحة» — أسهل من النسب المئوية.' },
    { t: 'متغيرات CSS: لون واحديتعديل واحد', d: 'بدل ما تكرر اللون في 20 مكان، حطّه في متغير جوّه :root وبعدين استخدمه. تغيير واحد بيغيّر كل الموقع — ده أول «نظام تصميم».', c: ':root { --primary: #2563eb; }\n.btn { background: var(--primary); }', tip: '💡 سمّي المتغير بـ معنى (--primary) مش بلونه (--blue) عشان تقدر تغيّره.' },
    { t: 'صور ووسائ متجاوبة', d: 'الصورة الكبيرة في الموبايل بتبطّئ الصفحة. حطّ width:100% وmax-width، واستخدم <picture> لو عايز صورة مختلفة لكل مقاس.', c: 'img { max-width: 100%; height: auto; display: block; }', tip: '💡 اكتب width وheight في الـ HTML عشان المتصفح يحجز مكان الصورة قبل تحميلها.' }
  ],
  2: [
    { t: 'دوال المصفوفات: map/filter/reduce', d: 'بدل ما تكتب حلقة لكل حاجة، ليك ثلاث أدوات: filter تختار، map تحوّل، reduce تجمع. تخيّلهم زي مصفاة ومفرمة وميزان.', c: 'const nums = [1,2,3,4];\nconst double = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconst total = nums.reduce((a,b) => a+b, 0);', tip: '💡 ابدأ بـ filter وبعدين map — أسهل من دمجهم في سطر واحد.' },
    { t: 'الكائنات والـ JSON', d: 'الكائن هو كراسة عناوين: اسم ولقبا وقيمة. والـ JSON هو نفس الكراسة بس مكتوبة كنص عشان تتبادلها مع السيرفر.', c: 'const user = { name: "أحمد", age: 25 };\nconst json = JSON.stringify(user);\nconst back = JSON.parse(json);', tip: '💡 JSON.stringify بتحوّل لطن، JSON.parse بتحوّل من نص لكائن.' },
    { t: 'معالجة الأخطاء try/catch', d: 'لو حاجة غلط، البرنامج مش لازم يقع. try يعمل المحاولة، catch يستقبل الخطأ، وfinally بيتنفّذ في كل الأحوال.', c: 'try {\n  JSON.parse("نص غلط");\n} catch (e) {\n  console.error("حصل خطأ:", e.message);\n}', tip: '💡 اكتب رسالة خطأ بالعربي للمستخدم، واحتفظ بالتفاصيل في console.' },
    { t: 'التخزين المحلي localStorage', d: 'المتغيرات بيتمسحوا لما تغلق الصفحة. localStorage بيحفظ حاجاتك في المتصفح حتى ترجع تاني — زي درج المكتب.', c: 'localStorage.setItem("theme", "dark");\nconst t = localStorage.getItem("theme");', tip: '💡 localStorage بيحفظ نصوص بس — استخدم JSON.stringify للكائنات.' }
  ],
  3: [
    { t: 'npm والحزم', d: 'الحزمة هي كود كتبه غيرك وجاهز تستخدمه. npm بيحملها وبيحفظها في node_modules، والـ package.json هو «قائمة المشتريات».', c: 'npm init -y\nnpm install lodash\nnode -e "console.log(require(\'lodash\').capitalize(\'hello\'))"', tip: '💡 ما ترفعش node_modules على GitHub — اكتبه في .gitignore.' },
    { t: 'اختصارات VS Code والإضافات', d: 'المطوّر السريع مش بيضيع وقته في النقر. Ctrl+P تفتح ملف، Ctrl+Shift+P كل الأوامر، وAlt+Shift+F بيرتّب الكود.', c: 'Ctrl+P        افتح ملف\nCtrl+Shift+P   لوحة الأوامر\nCtrl+/         تعليق سريع', tip: '💡 إضافات مفيدة: Prettier + ESLint + Live Server.' },
    { t: 'أساسيات HTTP ورموز الحالة', d: 'المتصفح والسيرفر بيتكلّموا بـ HTTP. كل طلب له طريقة (GET/POST) وكل ردّ له رقم: 200 تمام، 404 مش موجود، 500 خطأ سيرفر.', c: 'GET /tasks   → 200 OK\nPOST /tasks  → 201 Created\nGET /missing → 404 Not Found', tip: '💡 لو الشاشة فاضية، افتح Network في DevTools وشوف رقم الردّ أولًا.' },
    { t: 'كتابة README ونشر أول نسخة', d: 'الـ README هو «ورقة التعريف» بمشروعك: إيه يعمل، إزاي تشغّله، وإيه الأمثلة. من غيره حد مش هيعرف يستخدم شغلك.', c: '# اسم المشروع\n## التشغيل\nnpm install\nnpm start\n## ما تعلّمته\n...', tip: '💡 README واضح بيخلي مشروعك يبان احترافي حتى لو بسيط.' }
  ],
  4: [
    { t: 'القوائم والقواميس بـ comprehensions', d: 'بدل ما تعمل حلقة وتضيف، تقدر تبني قائمة في سطر. زي ما تقول «هاتلي مربع كل رقم» بدل ما تعدّهم واحد واحد.', c: 'squares = [n*n for n in range(1,6)]\nadults = {n:a for n,a in people if a >= 18}', tip: '💡 لو السطر طويل، ارجع للحلقة العادية — الوضوح أهم من القصر.' },
    { t: 'ملفات CSV بـ csv module', d: 'الـ CSV هو جدول مكتوب بفواصل. مكتبة csv بتيقرأ وتكتب الصفوف كقواميس، فتتعامل معاه كجدول مش كنص.', c: 'import csv\nwith open("tasks.csv", newline="", encoding="utf-8") as f:\n    for row in csv.DictReader(f):\n        print(row["title"])', tip: '💡 دايمًا افتح بـ newline="" عشان ما تظهرش أسطر فاضية على Windows.' },
    { t: 'التعامل مع API بـ requests', d: 'مكتبة requests بترسل طلب للإنترنت وتردّ لك بـ JSON. تخيّلها زي إنك بتبعت رسالة لمطعم وبيردّ لك بالأوردر.', c: 'import requests\nr = requests.get("https://api.example.com/items", timeout=10)\ndata = r.json()', tip: '💡 حط timeout دايمًا عشان برنامجك ما يعلقش للأبد.' },
    { t: 'اختبارات وحدة بسيطة', d: 'الاختبار بيسأل دالتك: «لو دخلت كذا، هتطلع كذا؟». لو غيّرت الكود بعدين، الاختبار بيقولك فورًا إنك كسرت حاجة.', c: 'import unittest\nclass T(unittest.TestCase):\n    def test_sum(self):\n        self.assertEqual(1+1, 2)\nunittest.main()', tip: '💡 ابدأ بواحد أو اثنين — مش لازم تغطّي كل الكود من أول يوم.' }
  ],
  5: [
    { t: 'مؤشرات إحصائية أساسية', d: 'المتوسط بيقولك «الوسط»، والوسيط بيقولك «اللي في النص»، والانحراف المعياري بيقولك «مشتتة ولا مركّزة». ثلاث أرقام بيحكوا قصة.', c: 'df["sales"].mean()\ndf["sales"].median()\ndf["sales"].std()', tip: '💡 لو فيه قيمة ضخمة شاذة، المتوسط يتأثر والوسيط أثبت.' },
    { t: 'استراتيجيات القيم الناقصة', d: 'مش كل فراغ معناه «امسحه». أحيانًا معناه «مفيش مبيعات»، وأحيانًا بيانات ناقصة. اسأل صاحب البيانات قبل ما تقرر.', c: 'df["sales"].fillna(0)\ndf["age"].fillna(df["age"].median())', tip: '💡 اطبع عدد القيم الناقصة بـ isna().sum() قبل أي قرار.' },
    { t: 'الجداول المحورية pivot_tables', d: 'الـ pivot table بيلخّص جدول طويل في جدول صغير: صفوف حسب شيء، وأعمدة حسب شيء تاني، وقيم محسوبة.', c: 'p = df.pivot_table(index="month", columns="city", values="sales", aggfunc="sum")\nprint(p)', tip: '💡 جرّب aggfunc="mean" لو عايز المتوسط بدل المجموع.' },
    { t: 'تصدير تقرير إلى Excel/HTML', d: 'خلاصة تحليلك لازم توصل لحد مش بيكتب Python. صدّر الجدول لـ Excel أو HTML عشان يفتحه في المتصفح.', c: 'summary.to_excel("report.xlsx", index=False)\nsummary.to_html("report.html")', tip: '💡 اكتب جملة خلاصة فوق الجدول — الرقم من غير تفسير مش مفهوم.' }
  ],
  6: [
    { t: 'القيود والفهارس', d: 'الـ constraint زي «الرقم ده لازم يكون فريد»، والـ index زي فهرس الكتاب بيسرّع البحث. الاتنين بيمنعوا الفوضى.', c: 'CREATE TABLE users (\n  id INTEGER PRIMARY KEY,\n  email TEXT UNIQUE NOT NULL\n);\nCREATE INDEX idx_email ON users(email);', tip: '💡 الفهرس بيسرّع القراءة بس بيبطّئ الإدخال شوية — استخدمه في الأعمدة اللي بتسأل عليها.' },
    { t: 'دوال التجميع', d: 'COUNT يعدّ، SUM يجمع، AVG يحسب المتوسط، MIN وMAX بيجيبوا الأطراف. دول بيجيبوا من الجدول إجابات بدل ما تعدّ بإيدك.', c: 'SELECT COUNT(*), SUM(total), AVG(total)\nFROM orders;', tip: '💡 COUNT(*) بيعدّ الصفوف، COUNT(عمود) بيتجاهل القيم الفاضية.' },
    { t: 'الاستعلامات الفرعية', d: 'جوه السؤال سؤال تاني: «هات العملاء اللي طلباتهم أكتر من المتوسط». دي subquery — زي ما تسأل وتستخدم إجابة سؤال تاني.', c: 'SELECT name FROM customers\nWHERE id IN (SELECT customer_id FROM orders WHERE total > 100);', tip: '💡 اكتب الاستعلام الداخلي لوحده وجرّبه الأول.' },
    { t: 'ربط Python بـ SQLite', d: 'مكتبة sqlite3 جوه Python بتفتح قاعدة بيانات محلية من غير سيرفر. ممتاز للمشاريع الصغيرة والتجارب.', c: 'import sqlite3\ncon = sqlite3.connect("app.db")\ncur = con.cursor()\ncur.execute("SELECT * FROM tasks")\nprint(cur.fetchall())', tip: '💡 استخدم ? بدل بناء النص بالـ f-string عشان تتجنب SQLi.' }
  ],
  7: [
    { t: 'Middleware: حاجات قبل الردّ', d: 'المiddleware هو «موظف الاستقبال»: بيفحص الطلب قبل ما يوصل للدالة. يصلح للـ logging والتحقق من الدخول.', c: '@app.before_request\ndef log():\n    print(request.method, request.path)', tip: '💡 قانون الـ middleware: لو رجّع حاجة، الطلب بيقف عنده.' },
    { t: 'معاملات المسار route params', d: '/users/5 مش لازم تكتب 5 دالات. تقدر تقول «أي رقم مكانه» وتقرأه من المتغير.', c: '@app.get("/users/<int:uid>")\ndef user(uid):\n    return {"id": uid}', tip: '💡 اكتب <int:uid> عشان ما يدخلش نص في مكان رقم.' },
    { t: 'التحقق من المدخلات validation', d: 'ما تثقش في أي حاجة جاية من المستخدم. قبل ما تحفظ، تأكد إن الاسم مش فاضي والبريد فيه @.', c: 'if not title.strip():\n    return {"error": "العنوان مطلوب"}, 400', tip: '💡 الردّ الواضح بيوفّر لك وقت في المستقبل.' },
    { t: 'الأخطاء والسجلات errors/logs', d: 'السيرفر لازم يردّ بأدب لما يحصل خطأ، ويسجّل التفاصيل لنفسه. استخدام try/except مع logging هو الطريق.', c: 'try:\n    ...\nexcept Exception as e:\n    app.logger.error(str(e))\n    return {"error": "خطأ داخلي"}, 500', tip: '💡 ما تبعتش تفاصيل الخطأ للمستخدم — دي معلومات للمطوّر بس.' }
  ],
  8: [
    { t: 'إعادة تعيين كلمة المرور', d: 'ما تبعتش كلمة المرور بالبريد. ابعت رابط لمرة واحدة وصالح لفترة قصيرة، واربطه بالمستخدم.', c: 'token = secrets.token_urlsafe(32)\n# خزّن الـ token مع وقت انتهاء صلاحيته', tip: '💡 خلّي صلاحية الرابط 15-30 دقيقة بس.' },
    { t: 'تحديد معدل الطلبات', d: 'لو حد بيجرّب كلمات مرور 1000 مرة في الدقيقة، لازم توقّفه. Rate limiting بيعدّ المحاولات ويمنع الزيادة.', c: '# مثال: 5 محاولات لكل IP في الدقيقة\nif attempts > 5: return "انتظر شوية", 429', tip: '💡 استخدم 429 Too Many Requests للردّ المناسب.' },
    { t: 'ترويسات الأمان CSP', d: 'Content-Security-Policy بيقول للمتصفح: «من أي مكان مسموح تحمّل سكربتات؟». لو مهاجم حقن سكربت، المتصفح يمنعه.', c: 'Content-Security-Policy: default-src \'self\'; script-src \'self\'', tip: '💡 ابدأ بـ Report-Only عشان تشوف إيه اللي هيتم منعه قبل التفعيل.' },
    { t: 'قائمة فحص أمنية وأدوات', d: 'قبل النشر: حدّث المكتبات، غيّر الأسرار، فعّل HTTPS، راجع صلاحيات قاعدة البيانات، وجرّب أدوات فحص بسيطة.', c: '- [ ] مفيش سِرّ داخل الكود\n- [ ] HTTPS مفعّل\n- [ ] المدخلات متحقق منها', tip: '💡 الأمن مش مرحلة أخيرة — هو عادة صغيرة كل يوم.' }
  ],
  9: [
    { t: 'الأيقونات والصور', d: 'الأيقونة مش زخرفة؛ هي اختصار لمعنى. استخدم أيقونة واحدة متسقة، واكتب aria-label لما تكون الأيقونة هي الزرار.', c: '<button aria-label="حذف"><svg>...</svg></button>', tip: '💡 الصورة الحقيقية أحسن من ٣ أيقونات غامضة.' },
    { t: 'الحركة والتفاعلات الصغيرة', d: 'حركة بسيطة (150ms) بتقول للمستخدم «حصل حاجة». الزيادة بتهدّئ الموقع وتتعب العين — القليل يكفي.', c: '.btn:active { transform: scale(.97); }\n.card { transition: transform .12s ease; }', tip: '💡 احترم تفضيل تقليل الحركة في النظام: prefers-reduced-motion.' },
    { t: 'النماذج والتسليم', d: 'ارسم الشاشات في Figma، اربطها ببعض، وبعدين سلّم المطوّر المقاسات والألوان. تخيّلها «خريطة قبل البناء».', c: 'Wireframe → High fidelity → Prototype → Handoff', tip: '💡 اكتب ملاحظة على كل زرار: «بيعمل إيه؟».' },
    { t: 'اختبار قابلية الاستخدام', d: 'خلّي ٣ أشخاص يجربوا شغلك من غير ما تشرح. لو ضاعوا في خطوة، المشكلة في تصميمك مش فيهم.', c: 'مهمة: «اعمل حساب»\nالمستخدم: أين الزرار؟\nالنتيجة: زرار غير واضح', tip: '💡 لا تدافع عن التصميم أثناء الاختبار — اكت بس ولاحظ.' }
  ],
  10: [
    { t: 'صفحة هبوط landing page', d: 'صفحة واحدة هدفها واحد: «اعمل حاجة». عنوان واضح، جملة واحدة تشرح، وزرار كبير. الباقي تفاصيل.', c: '<h1>نظّم مهامك في دقيقتين</h1>\n<p>مفيش تعقيد — ابدأ دلوقتي.</p>\n<a class="btn">جرّب مجانًا</a>', tip: '💡 زرار واحد واضح أحسن من خمسة زراير يتنافسوا.' },
    { t: 'مدونة بسيطة بـ Markdown', d: 'اكتب المقالات في ملفات Markdown وحوّلها لصفحات. كده تركز على الكتابة بدل ما تتصارع مع HTML.', c: '#.title\n## مقدمة\nنص المقال...', tip: '💡 خزّن التاريخ والعنوان في ملف واحد عشان تقدر ترتّب المقالات.' },
    { t: 'متتبع مصاريف', d: 'مشروع صغير بيجمع كل اللي تعلّمته: نموذج، قاعدة بيانات، جدول، ورسم بياني. كل مصروف له تاريخ ومبلغ وفئة.', c: '{"date":"2026-01-05","amount":25,"category":"أكل"}', tip: '💡 ابدأ بإضافة وعرض، وبعدين عدّل وحذف.' },
    { t: 'التوثيق والفيديو التعريفي', d: 'ال README بيشرح التشغيل، وفيديو قصير (دقيقتين) بيريّح اللي بيفتح شغلك. صوتك بكلماتك أهم من المونتاج.', c: 'README: المتطلبات → التشغيل → أمثلة → لقطات', tip: '💡 اكتب المشكلة اللي حلّيتها في أول سطر.' }
  ],
  11: [
    { t: 'إعدادات البيئات', d: 'التطوير غير الإنتاج. حطّ إعدادات مختلفة لكل بيئة في متغيرات، وما تخلّيش قاعدة البيانات الحقيقية على جهازك.', c: 'DEV_DB=sqlite:///dev.db\nPROD_DB=postgres://...', tip: '💡 ملف .env ما يترفعنش على GitHub — ضيفه لـ .gitignore.' },
    { t: 'اختبارات آلية', d: 'قبل كل نشر، شغّل اختبارات بسيطة على أهم الدوال. لو حاجة انكسرت، تعرف قبل المستخدم.', c: 'def test_total():\n    assert total([1,2,3]) == 6', tip: '💡 ابدأ بالدوال اللي لو غلطت هيخرب المشروع كله.' },
    { t: 'المراقبة والسجلات', d: 'بعد النشر مش هتشوف شاشة المستخدم. السجلات (logs) هي عيونك: بتقولك إيه حصل ومتى.', c: 'app.logger.info("تم تسجيل مستخدم جديد")\napp.logger.error("فشل الاتصال بقاعدة البيانات")', tip: '💡 اكتبTime مع كل سجل عشان تربطه بوقت الشكوى.' },
    { t: 'تلميع البورتفوليو والسيرة', d: 'غيّر العناوين من «مشروع 1» لـ «أداة تنظيم المهام». اكتب نتائج حقيقية: «قلّل وقت الإدخال من ٥ دقائق لدقيقة».', c: '- اسم المشروع → أداة تنظيم المهام\n- ما بنيته → النتيجة اللي وصلت لها', tip: '💡 صورة واضحة + رابط شغال = أول انطباع كويس.' }
  ],
  12: [
    { t: 'Git المتقدم', d: 'تعلم branch و merge و rebase بسيط. الـ branch زي نسخة تجريبية من الكراسة ما تبوّظش النسخة الأصلية.', c: 'git checkout -b feature/login\ngit add .\ngit commit -m "تسجيل الدخول"\ngit checkout main\ngit merge feature/login', tip: '💡 اعمل branch لكل ميزة، وامسحه بعد الدمج.' },
    { t: 'تحديات الكود', d: 'حل مسائل صغيرة كل يوم (30 دقيقة). مش عشان تحفظ، بل عشان تتدرّب تفكّر تحت ضيق وقت.', c: 'مثال: ترتيب الأعداد، عكس نص، جمع العناصر المكررة', tip: '💡 اكتب الحل بيدك قبل ما تشوف حل حد تاني.' },
    { t: 'أساسيات العمل الحر', d: 'العميل بيشترى «نتيجة واضحة» مش سطور كود. اكتب عرضًا بسيطًا: المطلوب، المدة، السعر، وإيه اللي هتسلّمه.', c: 'المطلوب: موقع تعريفي\nالمدة: ٥ أيام\nالتسليم: رابط شغال + ملفات', tip: '💡 اتفق على «تعديلين مجانًا» من البداية عشان ما تحصلش خلافات.' },
    { t: 'خطة الـ 6 شهور القادمة', d: 'اختار مسار واحد واكتب ٣ حاجات: اللي تتعلّمه، مشروع تنهيه، وعدد ساعات الأسبوع. الخطة اللي تتكتب بورقة أثبت من اللي في دماغك.', c: 'الشهر ١-٢: React أساسيات\nالشهر ٣-٤: مشروع بـ API\nالشهر ٥-٦: نشر + بورتفوليو', tip: '💡 راجع الخطة كل أحد وعدّلها — المرونة مش فشل.' }
  ]
};

// لكل درس لغة عشان الفلتر
const lessonLangs = {
  1: ['html','html','html','css','css','css','css','css'],
  2: ['js','js','js','js','js','js','js','js'],
  3: ['tools','tools','tools','tools','tools','tools','tools','tools'],
  4: ['python','python','python','python','python','python','python','python'],
  5: ['python','python','python','python','python','python','python','python'],
  6: ['sql','sql','sql','sql','sql','sql','sql','sql'],
  7: ['python','js','js','js','python','python','python','tools'],
  8: ['security','security','security','security','security','security','security','security'],
  9: ['design','design','design','design','design','design','design','design'],
  10: ['html','js','js','python','html','html','python','tools'],
  11: ['js','security','tools','tools','tools','tools','tools','design'],
  12: ['tools','tools','design','tools','tools','tools','tools','tools']
};

const yearRoot = document.getElementById('yearMonths');
if (yearRoot) {
  yearRoot.innerHTML = yearPlan.map(m => {
    const all = m.lessons.concat(extraLessons[m.n] || []);
    return `
    <details class="lesson year-month">
      <summary>${m.icon} الشهر ${m.n} — ${m.title} <small>8 دروس</small></summary>
      <div class="lesson-body">
        <p>${m.goal}</p>
        <div class="year-lessons">
          ${all.map((l, i) => `
            <details class="lesson year-lesson" data-lang="${(lessonLangs[m.n] || [])[i] || 'project'}">
              <summary>الدرس ${i + 1} — ${l.t}</summary>
              <div class="lesson-body">
                <p>${l.d}</p>
                <pre><code>${escapeHtml(l.c)}</code></pre>
                <div class="tip">${l.tip}</div>
                <label class="check"><input type="checkbox" data-progress="m${m.n}-${i + 1}"> خلصت الدرس ${i + 1} ✅</label>
              </div>
            </details>`).join('')}
        </div>
        <div class="notice soft">🎯 <strong>مشروع الشهر:</strong> ${m.project}</div>
        <a class="file-link" href="${m.file}">📄 افتح الشرح المفصّل لكل الدروس (Markdown)</a>
      </div>
    </details>`;
  }).join('');
}

// على GitHub Pages الـ Markdown بيتحوّل لـ HTML، وعلى الجهاز بيفتح مباشرة
if (location.protocol === 'http:' || location.protocol === 'https:') {
  document.querySelectorAll('a.file-link[href$=".md"]').forEach(a => {
    a.setAttribute('href', a.getAttribute('href').replace(/\.md$/, '.html'));
  });
}

/* ===== فلتر اللغات ===== */
let currentLang = 'all';
function applyLangFilter(lang) {
  currentLang = lang;
  document.querySelectorAll('.year-month').forEach(month => {
    let shown = 0;
    month.querySelectorAll('.year-lesson').forEach(lesson => {
      const ok = lang === 'all' || lesson.dataset.lang === lang;
      lesson.classList.toggle('hidden', !ok);
      if (ok) shown++;
    });
    month.classList.toggle('hidden', shown === 0);
    if (shown > 0 && lang !== 'all') month.open = true;
  });
}
document.querySelectorAll('.lang-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.lang-chip').forEach(c => c.classList.toggle('active', c === chip));
    searchInput.value = '';
    document.querySelectorAll('.lesson').forEach(l => l.classList.remove('hidden'));
    applyLangFilter(chip.dataset.lang);
    showToast('عرض دروس: ' + chip.textContent.trim());
  });
});

/* ===== تسجيل الدخول ===== */
let currentUser = null;
try { currentUser = JSON.parse(localStorage.getItem('course-user') || 'null'); } catch { currentUser = null; }
let authMode = 'quick';

const authModal = document.getElementById('authModal');
const authOverlay = document.getElementById('authOverlay');
const authName = document.getElementById('authName');
const authEmail = document.getElementById('authEmail');
const authPass = document.getElementById('authPass');
const accountFields = document.getElementById('accountFields');

function updateAuthUI() {
  const btn = document.getElementById('loginBtn');
  document.getElementById('loginLabel').textContent = currentUser ? currentUser.name.split(' ')[0] : 'دخول';
  btn.classList.toggle('logged-in', !!currentUser);
  const cur = document.getElementById('currentUser');
  cur.hidden = !currentUser;
  cur.textContent = currentUser
    ? `أنت داخل باسم ${currentUser.name}${currentUser.email ? ' — ' + currentUser.email : ''}`
    : '';
  document.getElementById('authLogout').hidden = !currentUser;
  document.getElementById('authSubmit').textContent = currentUser
    ? 'حدّث الاسم'
    : (authMode === 'quick' ? 'ادخل' : 'دخول / إنشاء حساب');
}

function openAuth() {
  authModal.classList.add('open');
  authOverlay.classList.add('show');
  if (currentUser) authName.value = currentUser.name;
  setTimeout(() => authName.focus(), 0);
}
function closeAuth() {
  authModal.classList.remove('open');
  authOverlay.classList.remove('show');
}
document.getElementById('loginBtn').addEventListener('click', openAuth);
document.getElementById('closeAuth').addEventListener('click', closeAuth);
authOverlay.addEventListener('click', closeAuth);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); });

document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    authMode = tab.dataset.mode;
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t === tab));
    accountFields.hidden = authMode !== 'account';
    document.getElementById('authNote').textContent = authMode === 'quick'
      ? '💡 الدخول السريع بيحفظ اسمك على جهازك بس — من غير بريد ولا كلمة مرور.'
      : '💡 البريد اختياري. كلمة المرور محفوظة مشفّرة على جهازك — ده مش بديل عن حساب حقيقي على سيرفر.';
    updateAuthUI();
  });
});

async function hashPass(p) {
  try {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p));
      return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {}
  let h = 0;
  for (const ch of p) h = ((h << 5) - h + ch.charCodeAt(0)) | 0;
  return 'fb' + Math.abs(h).toString(16);
}

document.getElementById('authSubmit').addEventListener('click', async () => {
  const name = authName.value.trim();
  if (!name) { showToast('اكتب اسمك أول ✍️'); authName.focus(); return; }
  let id;
  if (authMode === 'quick') {
    id = 'quick-' + name.toLowerCase();
    currentUser = { id, name, email: '', mode: 'quick' };
  } else {
    const pass = authPass.value;
    if (!pass) { showToast('اكتب كلمة مرور 🔒'); authPass.focus(); return; }
    const email = authEmail.value.trim().toLowerCase();
    id = 'acc-' + (email || name.toLowerCase());
    const accounts = JSON.parse(localStorage.getItem('course-accounts') || '{}');
    const hash = await hashPass(pass);
    if (accounts[id] && accounts[id].hash !== hash) { showToast('كلمة المرور غلط ❌'); return; }
    if (!accounts[id]) accounts[id] = { name, email, hash };
    localStorage.setItem('course-accounts', JSON.stringify(accounts));
    currentUser = { id, name, email, mode: 'account' };
  }
  localStorage.setItem('course-user', JSON.stringify(currentUser));
  closeAuth();
  updateAuthUI();
  loadProgress();
  showToast(currentUser.mode === 'quick' ? `أهلاً ${name} 👋` : `تم الدخول، أهلاً ${name} 🎉`);
});

document.getElementById('authLogout').addEventListener('click', () => {
  currentUser = null;
  localStorage.removeItem('course-user');
  authName.value = ''; authEmail.value = ''; authPass.value = '';
  updateAuthUI();
  loadProgress();
  closeAuth();
  showToast('تم تسجيل الخروج');
});
updateAuthUI();

/* ===== حفظ التقدّم ===== */
const checks = document.querySelectorAll('input[data-progress]');
const progressBar = document.getElementById('progressBar');
const progressLabel = document.getElementById('progressLabel');

function progressKey(id) {
  return 'progress-' + (currentUser ? currentUser.id + '-' : '') + id;
}

function loadProgress() {
  checks.forEach(box => {
    box.checked = localStorage.getItem(progressKey(box.dataset.progress)) === '1';
    markLabel(box);
  });
  updateProgress();
}

checks.forEach(box => {
  box.addEventListener('change', () => {
    localStorage.setItem(progressKey(box.dataset.progress), box.checked ? '1' : '0');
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
loadProgress();

document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm('متأكد إنك عايز تمسح كل التقدّم؟')) return;
  checks.forEach(box => {
    box.checked = false;
    markLabel(box);
    localStorage.removeItem(progressKey(box.dataset.progress));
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
  if (term === '' && currentLang !== 'all') applyLangFilter(currentLang);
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
