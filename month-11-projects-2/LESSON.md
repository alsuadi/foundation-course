# الشهر 11 — تطبيق كامل: قاعدة بيانات، حسابات، نشر، واختبارات

**الهدف في نهاية الشهر:** تحوّل تطبيق المهام لتطبيق full-stack حقيقي: SQLite، تسجيل دخول، نشر على الإنترنت، بيئة تطوير/إنتاج منفصلة، اختبارات آلية، ومراقبة بعد النشر.

> إنت عندك ٣ مشاريع من الشهر 10. الشهر ده بناخد واحد منهم (To-Do) ونرقّيه لدرجة إنه يصلح يتحط في سيرة ذاتية كـ „مشروع متكامل“.

---

### الدرس 1 — قاعدة بيانات حقيقية: SQLite مع Express

الدفتر الورقي (`tasks.json`) كان كافي لمشروع صغير، بس تخيل ١٠٠ زبون يكتبوا فيه في نفس الوقت — الورقة هتتمزّق. **SQLite** زي درج ملف واحد منظّم: فيه جداول، وأعمدة، وفهارس، وترتيب. وميزته للمبتدئ إنه مش محتاج تثبيت سيرفر قاعدة بيانات منفصل — الملف بيقع جنب الكود. هنستخدم `better-sqlite3` لأنه بسيط ومتزامن (يعني الطلب يتنفّذ فورًا من غير `await`). القاعدة الذهبية: ما تبنيش استعلام بـ concatenation — استخدم `?` وابعت القيم كـ parameters. كده أنت آمن من الـ SQLi اللي اتعلمته في الشهر 8.

```bash
npm install better-sqlite3
```

```js
// db.js
const Database = require("better-sqlite3");
const db = new Database("data/app.db");

db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_tasks_user ON tasks(user_id);
`);

module.exports = db;
```

```js
// server.js
const db = require("./db");

const listForUser = db.prepare(
  "SELECT id, title, done FROM tasks WHERE user_id = ? ORDER BY id DESC"
);
const insertTask = db.prepare("INSERT INTO tasks (user_id, title) VALUES (?, ?)");
const toggleTask = db.prepare("UPDATE tasks SET done = ? WHERE id = ? AND user_id = ?");
const deleteTask = db.prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?");

app.get("/api/tasks", (req, res) => {
  res.json(listForUser.all(req.session.userId));
});

app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title || title.length > 100) {
    return res.status(400).json({ error: "عنوان المهمة مطلوب (100 حرف كحد أقصى)" });
  }
  const info = insertTask.run(req.session.userId, title);
  res.status(201).json({ id: info.lastInsertRowid, title, done: 0 });
});

app.patch("/api/tasks/:id", (req, res) => {
  const result = toggleTask.run(
    req.body?.done ? 1 : 0,
    Number(req.params.id),
    req.session.userId
  );
  if (!result.changes) return res.status(404).json({ error: "مهمة مش موجودة" });
  res.json({ ok: true });
});

app.delete("/api/tasks/:id", (req, res) => {
  const result = deleteTask.run(Number(req.params.id), req.session.userId);
  if (!result.changes) return res.status(404).json({ error: "مهمة مش موجودة" });
  res.status(204).end();
});
```

| `tasks.json` | SQLite |
|---|---|
| ملف واحد يُعاد كتابته كله | جدول بصفوف |
| مفيش فهارس | `CREATE INDEX` |
| لازم تحوّل ID يدويًا | `AUTOINCREMENT` |
| `?` مش موجود | استعلامات بـ `?` |

خليني أشرح لك إيه اللي بيحصل ورا الكواليس: `db.prepare` بيجهّز الاستعلام مرة ويعيد استخدامه، فبيكون أسرع وبيحميك من SQLi لأن القيم بتتبعت منفصلة. الـ WAL بيخلّي القراءة والكتابة يعملوا مع بعض بدون ما يتعطّلوا. والـ index زي فهرس الكتاب: لو عندك ١٠٠٠ مهمة وكل طلب بيحسب حسب المستخدم، الفهرس بيوصل للمكان الصح بدل ما يقرأ كل الصفوف. لو غيّرت شكل الجدول بعد ما عندك بيانات، اكتب ملف migration بدل ما تمسح الملف وتبدأ من الصفر. وجرّب تعمل backup لملف app.db قبل أي تعديل كبير — ملف واحد بس، بس لو ضاع ضاعت كل البيانات.

> 💡 **فكرة:** لاحظ إن كل استعلام فيه `user_id = ?` — مش بس عشان الترتيب، ده كمان «فحص ملكية». لو حذفت الشرط ده، أي مستخدم يقدر يعدّل مهمة غيره بتغيير الرقم في الـ URL (Broken Access Control).

- [ ] جرّبت أضفت مهمة، أعدت تشغيل السيرفر، ولقيت المهمة لسه موجودة من قاعدة البيانات؟

---

### الدرس 2 — حسابات المستخدمين والصلاحيات

المطعم ليه زبائن وموظفين: الزبون يشوف طلباته بس، والمدير يشوف كل الطلبات. الشارة اللي بيلبسها الموظف هي الجلسة. أخطر خطأ مش إن حد يعرف كلمة مرور حد — أخطر إنه يكتب `/api/tasks/7` ويشوف مهمة مش بتاعته. عشان كده كل استعلام لازم يسأل: «مين انت؟» و«هل الحاجة دي بتاعتك؟». في الدرس 1 عملنا الجزء التاني بـ `user_id = ?`. دلوقتي بنعمل الجزء الأول: جدول `users` فيه `password_hash` (بصمة bcrypt مش الكلمة)، وتسجيل ودخول، وحارس `requireAuth`.

```js
const bcrypt = require("bcrypt");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

const findUser = db.prepare("SELECT * FROM users WHERE email = ?");
const createUser = db.prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)");

app.post("/register", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");
  if (!email.includes("@") || password.length < 8) {
    return res.status(400).json({ error: "إيميل صحيح وكلمة ٨ حروف على الأقل" });
  }
  if (findUser.get(email)) return res.status(409).json({ error: "الإيميل مستخدم" });
  const hash = await bcrypt.hash(password, 12);
  const info = createUser.run(email, hash);
  req.session.userId = info.lastInsertRowid;
  res.status(201).json({ ok: true });
});

app.post("/login", async (req, res) => {
  const user = findUser.get(String(req.body?.email ?? "").trim().toLowerCase());
  const ok = user && await bcrypt.compare(String(req.body?.password ?? ""), user.password_hash);
  if (!ok) return res.status(401).json({ error: "الإيميل أو كلمة المرور غلط" });
  req.session.userId = user.id;
  res.json({ ok: true });
});

function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: "ادخل أولاً" });
  next();
}

app.use("/api", requireAuth);
app.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});
```

| المسار | المسموح لمن |
|---|---|
| `/register` | أي حد |
| `/login` | أي حد |
| `/api/tasks` | مسجّل بس (`requireAuth`) |
| `/api/tasks/:id` | صاحب المهمة بس (`user_id = ?`) |
| `/admin/*` | أدمن بس (دور `role` في الجدول) |

زيّن الموقف: مستخدم سجّل، وبعدين حد سرق الجلسة قبل الدخول — ده اسمه Session Fixation. عشان كدهامسح الجلسة القديمة بعد الدخول الناجح بـ req.session.regenerate. كمان لو الإيميل مكرر، ما ترجعش رسالة بتقول «موجود» لحد ما تتحقق من الصيغة أولًا؛ دي تفاصيل صغيرة بس بتقلّل التسريب. والـ Rate Limit على /register كمان مهم لأن المهاجم بيقدر يملأ قاعدة البيانات بحسابات وهمية. ولو كل مستخدم ليهم دور، خزّن role في جدول users وافحصه في middleware منفصل. جرّب تسجّل بإيميل مستخدم مرتين وشوف الـ 409، وبعدين جرّب تفتح /api/tasks من غير كوكي وشوف الـ 401.

> 💡 **فكرة:** جرّب تفتح مهمة مستخدم تاني بتغيير الـ ID في المتصفح. لو ظهرت، معناها إنك نسيت شرط الملكية في استعلام واحد — دور على كل استعلاماتك وضيفه.

- [ ] جرّبت سجّلت مستخدمين اتنين، ودخلت ب واحد وحاولت تفتح مهمة التاني، ولقيت 404؟

---

### الدرس 3 — النشر: HTTPS، المتغيرات، ومنفذ المنصة

المطعم لحد دلوقتي شغال في مطبخ بيتك (`localhost`). النشر يعني تفتح فرع في الشارع: لازم تاخد معاك المفتاح (الأسرار)، والمغلّف (HTTPS)، ورقم الباب اللي الساحة بتديه لك (`PORT`). المنصات زي **Render** أو **Railway** بتعمل لك HTTPS مجاني وتديك `PORT` في المتغيرات — لازم تقرأه مش تكتب 3000 ثابت. كمان لازم تسمع على `0.0.0.0` مش `127.0.0.1` وإلا المنصة مش هتوصل لسيررك. وأضف مسار `/health` بيرجّع `{ok:true}` عشان المنصة تعرف إن التطبيق شغال. خطوات النشر: ارفع الكود على GitHub → اعمل Web Service → اربط الـ repo → حط أوامر Build و Start → ضيف المتغيرات → افتح الرابط.

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

```js
require("dotenv").config();

const PORT = Number(process.env.PORT) || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

app.get("/health", (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`شغال على المنفذ ${PORT} في بيئة ${NODE_ENV}`);
});
```

```env
# .env.example — يترفع على GitHub بالقيم الفاضية بس
PORT=3000
NODE_ENV=development
SESSION_SECRET=
DB_PATH=data/app.db
```

| الإعداد | المحلي | النشر |
|---|---|---|
| `PORT` | 3000 | من المنصة |
| `NODE_ENV` | development | production |
| كوكي `secure` | false | true |
| `DB_PATH` | `data/app.db` | مسار دائم على المنصة |
| HTTPS | مش مطلوب | جاهز من المنصة |

قبل ما تختار مكان النشر، افهم الفرق: المنصات زي Render بتديك HTTPS و PORT جاهزين وانت تكتب كودك بس، أما الـ VPS بيطلب منك تركّب Nginx وشهادة ومراقبة بنفسك — للمبتدئ المنصة أنسب. خطوة بخطوة: ارفع الكود، اعمل Web Service، اختار Node، اكتب Build Command و Start Command، حط المتغيرات، وافتح الرابط. بعد النشر جرّب /health من تليفونك مش من جهازك فقط. ولو صدارة الصفحة شغالة والـ API لا، غالبًا المشكلة في CORS لو الواجهة على دومين تاني. اكتب في README رابط النسخة المنشورة جنب رابط الكود.

> 💡 **فكرة:** لو الموقع شغال عندك ومش شغال على النت، في ٩٠٪ من الحالات السبب إنك سمعت `localhost` بدل `0.0.0.0`، أو نسيت تضيف `SESSION_SECRET` في لوحة المنصة. افحص دول أولًا قبل أي حاجة تانية.

- [ ] جرّبت نشرت التطبيق، فتحت `/health` من الرابط العام، وشوفت `{ok:true}`؟

---

### الدرس 4 — CI basics: GitHub Actions كقائمة فحص آلية

تخيل البوّاب قبل كل شيفت بيراجع قائمة: الباب مقفول، الكاميرا شغالة، الإطفاية موجودة. **CI** (Continuous Integration) هي القائمة دي بس بالكمبيوتر: كل مرة ترفع كود، كمبيوتر تاني بيئهّد، يركّب المكتبات، يشغّل الاختبارات، ويقول لك «أخضر» أو «أحمر». كده ما تكتشفش إن الكود مكسر بعد ما الزبائن دخلوا. بنكتب الملف في `.github/workflows/ci.yml`. الأوامر بسيطة: `checkout` يجيب الكود، `setup-node` يركّب Node، `npm ci` يركّب الحزم من الـ lock file، و `npm test` يشغّل الاختبارات. لو الاختبار فشل، الـ Pull Request هيظهر عليه علامة حمرا وتقدر تصلّح قبل الدمج.

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm test
```

```json
{
  "scripts": {
    "test": "node --test"
  }
}
```

```js
// src/validate.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { validateTitle } = require("./validate");

test("يرفض العنوان الفاضي", () => {
  assert.equal(validateTitle("   "), null);
});

test("ينظّف المسافات الزيادة", () => {
  assert.equal(validateTitle("  مهمتي  "), "مهمتي");
});
```

| المصطلح | المعنى |
|---|---|
| CI | فحص آلي عند كل رفع كود |
| CD | نشر آلي بعد نجاح الفحص |
| `npm ci` | تركيب حزم مطابقة للـ lock |
| ✅ / ❌ | نجح / فشل الفحص |

الـ CI والـ CD حرفين بس بيفرقوا كتير: CI يعني «كل كود الفريق يتفحص آليًا»، وCD يعني «ينشر لوحده بعد الفحص». إنت دلوقتي عندك النصف الأول. لاحظ إن `npm ci` مش `npm install` — الأول بيقرأ package-lock.json ويركّب نفس الإصدارات بالظبط، فالاختبار على GitHub بيشبه جهازك. لو ظهر في الاختبار أحمر، افتح الـ log واقرأ أول سطر غلط قبل ما تصلح. وجرّب تعمد كسر اختبار، ادفع الكود، وشوف الـ badge الأحمر، وبعدين أصلحه وشوفه أخضر. دي تجربة عملية بتعلّمك تثق في النظام بدل ما تخاف منه.

> 💡 **فكرة:** ابدأ باختبار واحد بس. اختبار واحد بيشغّل باستمرار أفضل من „خطة اختبارات“ مفيش منها حاجة على أرض الواقع.

- [ ] جرّبت رفعت كود وفتحت تبويب Actions في GitHub وشوفت الـ job الأخضر؟

---

### الدرس 5 — بيئات منفصلة: development و staging و production

المطعم بيحضّر وصفة جديدة في المطبخ التجريبي ويعطيها لعدد زبائن قبل ما يضيفها للقائمة الرسمية. كمان الكود: عندك **development** على جهازك (فيه Debug وبيانات وهمية)، و **staging** نسخة قريبة من النشر للتجربة، و **production** اللي الزبائن بيشوفوها. الفايدة إنك ما تجرّبش حاجة خطرة على بيانات حقيقية. عمليًا: متغيرات مختلفة في كل بيئة، وقاعدة بيانات منفصلة، ورسائل خطأ مفصّلة في التطوير بس. بنعمل `config.js` يقرأ المتغيرات مرة واحدة ويمنع تشغيل السيرفر لو السر ناقص في الإنتاج — كده بنكتشف الغلط قبل ما يفتح الباب.

```js
// config.js
require("dotenv").config();

const env = process.env.NODE_ENV || "development";

const config = {
  env,
  port: Number(process.env.PORT) || 3000,
  dbPath: process.env.DB_PATH || "data/app.db",
  sessionSecret: process.env.SESSION_SECRET,
  secureCookies: env === "production",
  verboseErrors: env !== "production"
};

if (env === "production" && !config.sessionSecret) {
  throw new Error("لازم SESSION_SECRET في الإنتاج");
}

module.exports = config;
```

```bash
# تطوير
$env:NODE_ENV = "development"; npm run dev

# إنتاج (على المنصة بتحط المتغيرات في لوحة الإعدادات)
# NODE_ENV=production
# SESSION_SECRET=... طويل وعشوائي
```

| البيئة | البيانات | Debug | الجمهور |
|---|---|---|---|
| development | وهمية | شغال | إنت بس |
| staging | نسخة منتهية | محدود | الفريق |
| production | حقيقية | مطفي | كل الناس |

الـ config file بيحميك من أسوأ لحظة: إنك تكتشف في الإنتاج إن السر ناقص بعد ما الزبائن دخلوا. بنقرأ المتغيرات مرة واحدة في ملف واحد، ونموت فورًا لو NODE_ENV=production و SESSION_SECRET فاضي. كمان بنفصل قاعدة البيانات: ملف محلي للتجريب، وملف تاني على المنصة للنشر. والـ .env.example بيقول للمطوّر التاني إيه المتغيرات المطلوبة من غير ما يفضح قيمها. جرّب تشغّل السيرفر بـ NODE_ENV=production في جهازك من غير سر، وهتلاقي رسالة واضحة في Terminal بدل ما التطبيق يشتغل مكشوف. دي «الفشل المبكر»، وده سلوك محبوب في الفرق المحترفة.

> 💡 **فكرة:** متشاركش قاعدة بيانات الإنتاج مع التطوير ولا بنسخة ولا بـ „جرّب بس“. حادثة واحدة كافية تمسح بيانات حقيقية — افصلهم من أول يوم.

- [ ] جرّبت شغّلت السيرفر بـ `NODE_ENV=production` من غير سر، وشوفت إنه رفض يبدأ بدل ما يشتغل مكشوف؟

---

### الدرس 6 — اختبارات آلية: من التأكيد إلى اختبار الـ API

في الدرس 4 كتبنا اختبارين صغيرين بـ `node:test` الموجود جوّه Node — يعني مفيش مكتبة إضافية. دلوقتي بنكمّل: اختبار **وحدة** لدالة نقية (زي تحقق العنوان)، واختبار **تكامل** بيسأل السيرفر الفعلي بـ `supertest`. الفرق بسيط: اختبار الوحدة بيفحص قطعة صغيرة لوحدها، واختبار التكامل بيفحص إن القطع شغالة مع بعضها (طلب → middleware → route → قاعدة بيانات). علشان الـ supertest يشتغل، بنصدّر `app` من ملف منفصل بدل ما نبدأ `listen` جوه الاختبار. كده بنطمّن إن `/health` و `/api/tasks` لسه شغالين بعد كل تعديل.

```bash
npm install --save-dev supertest
```

```js
// app.js
const express = require("express");
const app = express();

app.use(express.json());
app.get("/health", (req, res) => res.json({ ok: true }));
app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title) return res.status(400).json({ error: "اكتب عنوان" });
  res.status(201).json({ id: 1, title });
});

module.exports = app;
```

```js
// test/api.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");

test("GET /health يرجّع 200", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.ok, true);
});

test("POST /api/tasks يرفض العنوان الفاضي", async () => {
  const res = await request(app).post("/api/tasks").send({ title: "  " });
  assert.equal(res.status, 400);
  assert.match(res.body.error, /عنوان/);
});

test("POST /api/tasks يضيف مهمة", async () => {
  const res = await request(app).post("/api/tasks").send({ title: "مذاكرة" });
  assert.equal(res.status, 201);
  assert.equal(res.body.title, "مذاكرة");
});
```

| النوع | بيفحص إيه | مثال |
|---|---|---|
| وحدة | دالة واحدة | `validateTitle` |
| تكامل | طلب كامل | `/api/tasks` |
| Smoke | إن التطبيق يفتح | `/health` |

الاختبار الجيد بيقول لك إيه المتوقع قبل ما ينفذ. في `node:test` بتكتب `test("...", () => ...)` وبتستخدم assert للتأكد. اختبار الوحدة بيفحص دالة نقية زي validateTitle، واختبار التكامل بيفحص طلب حقيقي بـ supertest. سمّي الاختبار بجملة، مش test1 وtest2. وجرّب تغيير سطر في الكود عمدًا وشوف الاختبار بيمسكه — لو ما مسكش، الاختبار كان سطحي. وابدأ بالحالات الثلاث: النجاح، المدخل الفاضي، والخطأ. سبعة اختبارات صغيرة مركّزة أفضل من اختبار ضخم بيختبر كل حاجة في وقت واحد ويصعب تتبّع خطئه.

> 💡 **فكرة:** سمّي الاختبار بجملة بتقول إيه المتوقع — `يرفض العنوان الفاضي` أوضح من `test1`. لما يفشل بعد شهرين، هتعرف فورًا إيه اللي انكسر من غير ما تقرأ الكود.

- [ ] جرّبت شغّلت `npm test`، وشوفت ٣ اختبارات نجحوا، وعمدت تغيير سطر في الكود وشوفت الاختبار بيمسكه؟

---

### الدرس 7 — المراقبة والسجلات بعد النشر

المطعم بعد الافتتاح بيشوف «كام طلب جالي اليوم، وفي أي وقت زحمة، وإيه اللي اتكسر». التطبيق كمان: النشر مش نهاية الشغل — لازم تعرف إنه شغال لحد ما حد يخبرك العكس. أبسط ٣ حاجات: (١) سجلات منظّمة بـ `morgan` أو كائن JSON، (٢) مسار `/health` بيقيس قاعدة البيانات كمان، (٣) فحص دوري من خارج التطبيق (مثلاً UptimeRobot مجاني) يبعت لك تنبيه لو الموقع نزل. متطبعش كلمات المرور أو الـ tokens في السجلات — زي ما ما تكتبش أسرار على لوحة المطعم.

```js
const morgan = require("morgan");

morgan.token("safe-url", (req) => req.path); // من غير query اللي ممكن فيه token
app.use(morgan(":method :safe-url :status :response-time ms"));

app.get("/health", (req, res) => {
  try {
    db.prepare("SELECT 1 AS ok").get();        // قاعدة البيانات شغالة؟
    res.json({ ok: true, uptime: process.uptime() });
  } catch (err) {
    res.status(503).json({ ok: false, error: "قاعدة البيانات مش متاحة" });
  }
});

app.use((err, req, res, next) => {
  console.error(JSON.stringify({
    level: "error",
    at: new Date().toISOString(),
    path: req.path,
    message: err.message
  }));
  res.status(500).json({ error: "حصل خطأ، حاول تاني" });
});
```

| الإشارة | المعنى | الإجراء |
|---|---|---|
| HTTP 200 على `/health` | كل حاجة تمام | ولا حاجة |
| HTTP 503 | قاعدة البيانات مكسورة | راجع الـ DB |
| كتير 404 | روابط قديمة أو غلط | راجع السجلات |
| كتير 429 | محاولات كتير | راجع الـ rate limit |

بعد النشر، السجلات هي عينيك. اكتبها بصيغة JSON فيها الوقت والطريق والحالة، وسهّل قراءتها بدل ما تطبع جمل طويلة عشوائية. ومتطبعش req.body كامل لأنه ممكن فيه كلمة مرور أو token. مسار /health لازم يفحص قاعدة البيانات كمان؛ لو السيرفر شغال والـ DB مقطوعة، قول 503 بدل 200. والفحص الخارجي بيجي من موقع تاني يبعت طلب كل دقيقة — كده هتعرف إن الموقع نزل حتى لو إنت نايم. جرّب توقف قاعدة البيانات شوية وشوف الـ 503، وبعدين شغّلها تاني وشوف الـ 200 رجع. دي «المراقبة» في أبسط صورها.

> 💡 **فكرة:** السجلات مش „ملف زيادة“ — هي الفيلم اللي بترجع له لما حاجة تحصل. اكتب فيها الوقت والطريق والحالة بس، وامسح منها أي بيانات حساسة.

- [ ] جرّبت فتحت `/health` بعد النشر، وعملت طلب غلط ولقيت الأخطاء في السجلات من غير كلمات مرور؟

---

### الدرس 8 — تلميع البورتفوليو والسيرة الذاتية

المطعم ممكن يكون طبخه حلو، بس لو القائمة مكتوبة بخط صغير وبدون أسعار، الزبون هيطلب حاجة تانية. البورتفوليو والـ CV هما القائمة دي. حوّل مشاريعك لسطور بتقول **النتيجة** مش الوظيفة: بدل «استخدمت Express» اكتب «بنيت API بـ Express بيحفظ المهام في SQLite ويدعم تسجيل دخول». ابدأ بفعل (بنيت، صمّمت، حلّلت)، واذكر رقم لو عندك (٣ مشاريع، ٥ مسارات، ٧٥٪ أسرع في التحميل). قسّم الـ CV: تعريف قصير، مهارات (HTML/CSS/JS/Python/Node/Express/SQLite/Git)، مشاريع، تعليم، وتواصل. وحدّث GitHub Profile README بـ „إيه اللي بشتغل عليه دلوقتي“.

```md
## خبرة عملية — مشاريع

**Taskly — تطبيق إدارة مهام كامل** | Node · Express · SQLite · bcrypt
- بنيت API من ٥ مسارات مع حفظ البيانات في SQLite بدل ملف JSON.
- أضفت تسجيل دخول بـ bcrypt وجلسات، ومنعت تعديل مهام المستخدمين التانيين.
- نشرت التطبيق مع متغيرات بيئة منفصلة واختبارات آلية بـ GitHub Actions.

**لوحة بيانات المبيعات** | Python · pandas · JavaScript
- حلّلت ملف CSV وطلعت ملخص بالفئات، وعرضته كشرائط CSS في المتصفح.

## مهارات
HTML · CSS · JavaScript · Python · Node.js · Express · SQLite · Git · Figma
```

```bash
git log --oneline --since="1 month ago"
git status --short
```

| القسم | إيه يكتب فيه |
|---|---|
| التعريف | سطران: مين إنت + إيه بتعمل |
| المشاريع | ٣ كروت بفعل ونتيجة |
| المهارات | أدوات استخدمتها فعلًا |
| الروابط | GitHub + نسخة منشورة |

> 💡 **فكرة:** اطلب من حد تاني يقرأ الـ CV في ٣٠ ثانية و يقول لك «إيه اللي فهمته عنك؟» — لو قال „مطور بيعمل حاجات“ بدل „مطور باني تطبيقات ويب كاملة“، أعد الصياغة.

- [ ] جرّبت كتبت ٣ أسطر CV بفعل ونتيجة، وحدّثت GitHub Profile، وعرضتها على زميل؟

---

## 🎯 مشروع الشهر

**الاسم:** «Taskly» — النسخة الكاملة من تطبيق المهام:

1. SQLite بجدول `users` وجدول `tasks` و `user_id` في كل استعلام.
2. تسجيل ودخول بـ `bcrypt`، جلسات `httpOnly`، وحارس `requireAuth`.
3. نشر على Render/Railway مع `PORT` و `SESSION_SECRET` من المتغيرات، و`/health` شغال.
4. ملف `.env.example` و بيئتان على الأقل (development/production) منفصلتان.
5. ٣ اختبارات تعمل بـ `npm test`، و workflow في GitHub Actions يشغّلهم.
6. سجلات `/health` وأخطاء بدون كلمات مرور + فحص دوري للموقع.
7. قسم „المشروع ده“ في README بصيغة CV، و٣ أسطر جاهزة للسيرة الذاتية.

لو حاجة وقفت معاك في النشر أو الاختبارات، ابعتلي اسم الخطوة والرسالة وهكمّل معاك سطر بسطر 💪.
