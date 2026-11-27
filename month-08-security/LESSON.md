# الشهر 8 — الأمن: فكّر زي المهاجم قبل ما يفكّر فيك

**الهدف في نهاية الشهر:** تعرف أشهر الثغرات، وتحمي تطبيق الشهر 7 منها: تسجيل دخول آمن، جلسات، كلمات مرور مش مخزنة كنص، وأسرار مش مكتوبة في الكود.

> إنت اتعلمت في الشهر 4 إن «مفيش ثقة في أي حاجة جاية من المستخدم». الشهر ده هنحوّل الجملة دي لعادات يومية وعملية.

---

### الدرس 1 — تفكير المهاجم: إيه هو OWASP Top 10؟

تخيل بيتك: الباب، الشباك، مفتاح الباب، والجار اللي بيسألك «مين في البيت؟». المهاجم مش دايمًا بيكسر الباب؛ ساعات بيقول حاجة بريئة عشان تفتح له. **OWASP Top 10** هي قائمة أشهر ١٠ طرق بيدخل منها المطوّرين على مواقعهم — مش عشان تحفظها غيبًا، لكن عشان تسأل نفسك السؤال الصح قبل ما تنشر: «إنت واثق في إيه بالظبط؟ ومنين جت البيانات دي؟». خليني أعمل معاك تمرين بسيط: خد أي استعلام أو زر في تطبيقك واسأل ٣ أسئلة — مين يقدر يوصل له؟ إيه اللي يقدر يكتبه؟ هيحصل إيه لو كذب وكتب حاجة تانية؟ لو ما عرفتش تجاوب، عندك شغل.

القائمة مترتبة حسب الخطورة والشيوع. أهم حاجات تبدأ بيها كـ مبتدئ:

| الخطر بالاسم الرسمي | بلغة بسيطة | أول دفاع تعمله |
|---|---|---|
| Broken Access Control | حد يفتح حاجة مش بتاعته | افحص الملكية في كل طلب |
| Cryptographic Failures | بيانات أو كلمات مرور متخزنة عادي | bcrypt + HTTPS |
| Injection | كلام المستخدم يتحول لأمر SQL | استعلامات بـ `?` / `%s` |
| Security Misconfiguration | إعدادات افتراضية مفتوحة | أغلق Debug في النشر |
| Vulnerable Components | مكتبة قديمة فيها ثغرة | `npm audit` دوريًا |

**مثال عملي على «تنظيف البيانات قبل استخدامها»:**

```js
function cleanTitle(input, max = 100) {
  const text = String(input ?? "").trim();   // لو null أو undefined → نص فاضي
  return text.slice(0, max);                 // حد أقصى عشان ما يتعملش تخزين ضخم
}

const title = cleanTitle("   مهمتي   ");
console.log(title); // "مهمتي"
```

الـ `String(input ?? "")` معناها إنك ما بتفترضش إن البيانات نص — المهاجم يقدر يبعت `null` أو رقم أو object. الـ `slice` بيحميك من حد يبعت نص طويل جدًا يوجّع السيرفر. دي مش «حماية سحرية»، دي أول خطوة بس: تتحقق من الشكل والطول، وبعدين تقرر تتعامل معاها إزاي.

> 💡 **فكرة:** الأمان مش طبقة بتركبها في الآخر زي الـ CSS؛ ده زي ما تختار الباب وتركّبه من أول بناء البيت. كل سطر تكتبه اسأل فيه: «لو حد كذب هنا، هيحصل إيه؟»

- [ ] جرّبت طبّقت `cleanTitle` على مدخلات غريبة (رقم، `null`، نص طويل) وشوفت إن الكود ما انكسرش؟

---

### الدرس 2 — XSS و SQL Injection: لما الكلام يتحول لأوامر

المطعم استلم ورقة من زبون مكتوب عليها «أحبّ الشوربة». النادل قرأها ككلام وعرضها على لوحة الإعلانات. بس زبون تاني كتب «امسح كل الحسابات» — لو النادل نفّذ الورقة بدل ما يقرأها ككلام، دي بالظبط **XSS**: سكربت جاي من المستخدم وتنفّذ في صفحة المستخدمين. أما **SQL Injection** فزي ما تكتب في خانة الاسم: `أحمد' OR 1=1 --`؛ بدل ما قاعدة البيانات تفهمها «اسم»، تفهمها «أمر» وترجّع كل الصفوف. الفكرة واحدة في الاتنين: خلط بين «بيانات» و«أوامر».

**XSS — الحل:** ما تكتبش كلام المستخدم داخل `innerHTML`. استخدم `textContent` أو عناصر DOM زي ما عملنا في الشهر 7.

```js
const comment = "<img src=x onerror=alert('XSS')>";   // مدخلات عدائية

// ❌ خطير: المتصفح هيقرأ الـ tag كأمر
document.querySelector("#box").innerHTML = comment;

// ✅ آمن: هيظهر كنص على الشاشة بس
document.querySelector("#box").textContent = comment;

// ✅ كمان آمن: بناء عنصر بـ createElement
const p = document.createElement("p");
p.textContent = comment;
document.querySelector("#box").append(p);
```

**SQLi — الحل:** ما تجمعش النص بالـ `+` أو الـ f-string جوه الاستعلام. سيب مكان فاضي `?` (أو `%s`) وابعت القيمة كـ parameter منفصل.

```python
# مثال بـ sqlite3 (موجود مع Python)
import sqlite3

conn = sqlite3.connect("app.db")
cur = conn.cursor()
cur.execute("CREATE TABLE IF NOT EXISTS users (email TEXT, password_hash TEXT)")

email = input("الإيميل: ")   # دخل المستخدم — مش موثوق

# ❌ لا تعمل كده أبدًا:
# cur.execute(f"SELECT * FROM users WHERE email = '{email}'")

# ✅ صح: القيمة بتتبعت منفصلة، مش جزء من الأمر
cur.execute("SELECT * FROM users WHERE email = ?", (email,))
print(cur.fetchone())
conn.close()
```

```js
// لو بتستخدم MySQL/Pg في Node، نفس الفكرة:
await pool.execute("SELECT * FROM users WHERE email = ?", [email]);
```

| الثغرة | إيه بيحصل | الحل المختصر |
|---|---|---|
| XSS | سكربت يتنفّذ في صفحة غيرك | `textContent` بدل `innerHTML` |
| SQLi | استعلام يتعدّل لك | `?` / `%s` بدل concatenation |
| تخزين XSS | التعليق الشرير يتحفظ في DB | نظّف قبل العرض كمان |
| DOM XSS | JS يقرأ من `location` ويحطه في الصفحة | تحقق من القيمة قبل العرض |

خليني أوسّع لك الصورة شوية: الـ XSS ثلاث أنواع. المتخزّن (Stored) زي تعليق اتحفظ في قاعدة البيانات وبيظهر لكل الناس، والمنعكس (Reflected) زي رابط فيه نص شرير بيظهر في رسالة البحث، والـ DOM اللي بيحصل جوّه JavaScript لما يقرأ من location ويحطّه في الصفحة. الحل واحد في الثلاثة: تعامل مع البيانات كنص عند العرض، وخلي الـ CSP احتياطي. كمان الـ HttpOnly بيقلّل ضرر السرقة لأن السكربت ما يقدرش يقرأ الكوكي. جرّب تحط التعليق الشرير في نموذج التعليقات عندك، وافتح الصفحة من متصفح تاني، وشوف إنه ظهر كنص عند الاتنين.

> 💡 **فكرة:** افتح الكود وابحث عن كلمتين: `innerHTML` وأي `'` جوه استعلام SQL. لو لقيتهم، قف ودور على البديل قبل ما ترفع الكود على GitHub.

- [ ] جرّبت حطّيت `<script>alert(1)</script>` في حقل تعليق وتأكدت إنه ظهر كنص وما عملش Alert؟

---

### الدرس 3 — كلمات المرور والجلسات: bcrypt والـ cookies

تخيل البوّاب واقف على باب المطعم. الزبون بيقول «اسمي أحمد وكلمة سري هي 1234». البوّاب **ما يكتبش الكلمة في الدفتر** — يكتب بصمة مش قابلة للرجوع اسمها **Hash**، وزيادة «ملح» عشوائي اسمه **Salt** عشان لو زبونين كتبوا نفس الكلمة، البصمتين يبقوا مختلفين. وبعد ما يتأكد، يديه تذكرة دخول مكتوب عليها رقم الجلسة — دي الـ **Cookie**. التذكرة فيها الرقم بس، مش الاسم والكلمة. كده لو حد سرق التذكرة، هيقدر يدخل بس ما يعرفش يصنع تذكرة تانية.

**القواعد:** مفيش تخزين كلمات مرور كنص عادي أبدًا. استخدم `bcrypt` بـ cost 12 (رقم متوسط: لا بطيء ولا ساذج). قارن بالـ `bcrypt.compare`، مش بـ `===`. والـ session cookie لازم تكون `httpOnly` (JS ما يقرأهاش)، و `sameSite: "lax"` (تحمي من CSRF)، و `secure: true` لما تكون على HTTPS.

```bash
npm install bcrypt express-session dotenv
```

```js
require("dotenv").config();   // يقرأ ملف .env
const bcrypt = require("bcrypt");
const session = require("express-session");

app.use(session({
  secret: process.env.SESSION_SECRET,   // سر طويل من .env — مش مكتوب هنا
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 2          // ساعتين
  }
}));

// تسجيل جديد
app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(String(password), 12);
  await saveUser(String(email).trim(), hash);   // بنخزّن الـ hash بس
  res.status(201).json({ ok: true });
});

// دخول
app.post("/login", async (req, res) => {
  const user = await findUserByEmail(String(req.body.email));
  const ok = user && await bcrypt.compare(String(req.body.password), user.password_hash);
  if (!ok) return res.status(401).json({ error: "الإيميل أو كلمة المرور غلط" });
  req.session.userId = user.id;       // التذكرة اتكتبت
  res.json({ ok: true });
});

// حارس للصفحات الخاصة
function requireLogin(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: "ادخل أولاً" });
  next();
}

app.get("/api/me", requireLogin, (req, res) => {
  res.json({ userId: req.session.userId });
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});
```

| المصطلح | المعنى | مثال |
|---|---|---|
| Hash | بصمة مش قابلة للرجوع | `bcrypt.hash` |
| Salt | ملح عشوائي جوه الـ hash | بيعمله bcrypt لوحده |
| Session | رقم الجلسة في السيرفر | `req.session` |
| Cookie | التذكرة عند المتصفح | `httpOnly` + `sameSite` |

ليه bcrypt بطيء قصدًا؟ لأن البطء هنا ميزة: المهاجم اللي يجرّب مليون كلمة مرور هيحتاج سنين بدل دقائق. الـ cost 12 يعني تكرارات كتير جوه الـ hash، والـ salt بيتولد لوحده داخل النتيجة فمحتاجش تخزّنه في عمود منفصل. فرّق كمان بين الـ Hash والـ Encryption: الهاش مش قابل للرجوع، والتشفير قابل للفك بالمفتاح — كلمات المرور بنهشّرها مش بنشفّرها. والـ Session مش بديل عن الـ JWT بالضرورة؛ الجلسة أسهل للمبتدئ لأن السيرفر يقدر يلغيها فورًا. جرّب تطبع الـ hash مرتين لنفس الكلمة وهتلاقي اتنين مختلفين، وده دليل إن الـ salt شغال.

> 💡 **فكرة:** لو المستخدم ضغط «خروج»، امسح الجلسة بـ `req.session.destroy()` — مش كافي تمسح الكوكي من المتصفح لوحدك. ولو حاجة وقفت معاك في الـ `secure`، جرّبه `false` محليًا و `true` بعد النشر على HTTPS.

- [ ] جرّبت سجّلت مستخدم، فتحت `/api/me` قبل الدخول (401) وبعد الدخول (200)، وبعدين عملت Logout؟

---

### الدرس 4 — CSRF و HTTPS والأسرار: آخر ٣ أبواب

خلينا نكمّل حكاية البوّاب. حد وقف بره المطعم وبعت ورقة طلب باسمك وهو عارف إنك بتدخل بالكوكي بتاعك — البوّاب شاف التذكرة وصدّق الورقة. دي **CSRF**: طلب اتعمل من موقع تاني بس المستخدم مش عارف. الحل إن كل ورقة فيها «كلمة لمرة واحدة» (**CSRF token**) مطابقة للي في الجلسة. تاني باب: الكلام بين الزبون والبوّاب مكتوب على ورقة مفتوحة — أي حد في الطريق يقدر يقرأها. **HTTPS** يحط الكلام في مغلّف مختوم (TLS). تالت باب: مفاتيح الخزنة (الأسرار) ما تتكتبش على باب المطعم — تتحط في `.env` بره الكود.

```bash
npm install helmet csurf dotenv
```

```js
require("dotenv").config();
const crypto = require("crypto");
const helmet = require("helmet");

app.use(helmet());                       // رؤوس حماية جاهزة
app.use(express.json());                 // لازم قبل فحص الـ token
app.use((req, res, next) => {
  if (!req.session.csrf) {
    req.session.csrf = crypto.randomBytes(24).toString("hex");
  }
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    const sent = req.body?._csrf || req.headers["x-csrf-token"];
    if (sent !== req.session.csrf) {
      return res.status(403).json({ error: "طلب غير موثوق" });
    }
  }
  next();
});

app.get("/form", requireLogin, (req, res) => {
  res.send(`<form method="post" action="/api/tasks">
    <input type="hidden" name="_csrf" value="${req.session.csrf}">
    <input name="title" required><button>إضافة</button>
  </form>`);
});
```

في المتصفح مع `fetch` ابعت الهيدر:

```js
const token = document.querySelector('[name="_csrf"]').value;
await fetch("/api/tasks", {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-csrf-token": token },
  body: JSON.stringify({ title: "مهمة جديدة" })
});
```

ملف `.env`:

```env
SESSION_SECRET=اكتب-هنا-نص-طويل-عشوائي-جداً
NODE_ENV=development
```

ملف `.gitignore`:

```gitignore
node_modules/
.env
data/*.db
```

ولو النشر على سيرفر عادي (بدون منصة بتعمل HTTPS لوحدها)، حول كل HTTP لـ HTTPS ومعاك Let's Encrypt مجاني. على Render/Railway الـ HTTPS بييجي جاهز — بس لازم تخلي `secure: true` في الكوكي.

| الباب | الخطر | الحل |
|---|---|---|
| CSRF | طلب مزوّر بكوكيك | token + `sameSite: "lax"` |
| HTTPS | تنصّت على الكلام | شهادة TLS + تحويل كل الروابط |
| Secrets | سر مكتوب في الكود | `.env` + `.gitignore` |
| رؤوس المتصفح | صفحة تُفتح في iframe | `helmet()` |

زيّن الصورة في بالك: الزبون بيملأ ورقة في المطعم، وحد تاني بعت نفس الورقة باسمه لأنه عارف إن البوّاب بيصدّق التذكرة. الـ SameSite=Lax بيوقف أغلب الحالات دي لأن المتصفح ما بيبعتش الكوكي مع طلب من موقع تاني، والـ token بيكمّل الباقي. حطّ الـ token في hidden input أو في هيدر X-CSRF-Token، وقارنه باللي في الجلسة في كل طلب غلط أو تعديل. ولو رابطك اترسل لموقع تاني، الـ Referrer-Policy: no-referrer بيمنع وصول رابط إعادة التعيين لصاحبه. جرّب تبعت POST من Console من غير الهيدر، وهتلاقي الـ 403 سواء كنت مسجّل أو لا.

> 💡 **فكرة:** قبل كل `git add .` افتح `.gitignore` وتأكد إن `.env` وملفات قاعدة البيانات مش جوه الـ commit. لو انرفع سر بالغلط، غيّره فورًا — مسحه من آخر commit مش كافي لأنه لسه في التاريخ.

- [ ] جرّبت بعت POST من غير الـ token وشوفت الـ 403، وبعتها بالـ token وشوفت الـ 201؟

---

### الدرس 5 — إعادة تعيين كلمة المرور بأمان

تخيل زبون نسي كلمة مرور الباب. البوّاب **ما يقولهاش** — ولا حتى يقرأها من الدفتر ( أصلاً مش مكتوبة ). بدل كده بيديه «رقم مؤقت» صالح ١٠ دقائق ويستخدمه مرة واحدة بس، وبعدين يتلف. لو حد سرق الرقم، هيستفيد منه لمدة قصيرة ومرة واحدة بس. كده بالظبط **Password Reset**: بنبعت رابط فيه `token` عشوائي، بنخزّن بصمته (hash) في قاعدة البيانات مع تاريخ انتهاء، ولما المستخدم يفتح الرابط بنقارن البصمة ونتأكد إن الوقت لسه جوه. وأهم قاعدة: الرد على «نسيت كلمة المرور» دايمًا واحد — «لو الإيميل مسجّل، هنبعت لك رابط» — عشان ما نقولش للمهاجم إيه الإيميلات الموجودة عندنا.

```bash
npm install crypto nodemailer
```

```js
const crypto = require("crypto");
const bcrypt = require("bcrypt");

function makeResetToken() {
  return crypto.randomBytes(32).toString("hex");   // ٦٤ حرف عشوائي
}

app.post("/forgot-password", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const user = await findUserByEmail(email);

  if (user) {
    const token = makeResetToken();
    const tokenHash = await bcrypt.hash(token, 10);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // ١٥ دقيقة
    await saveResetToken(user.id, tokenHash, expiresAt);
    // في التطوير: اطبع الرابط. في النشر: ابعته بإيميل بـ nodemailer
    console.log(`رابط إعادة التعيين: /reset/${token}`);
  }

  // نفس الرد في الحالتين — مفيش تسريب لوجود الإيميل
  res.json({ ok: true, message: "لو الإيميل مسجّل، هنبعت لك رابط" });
});

app.post("/reset/:token", async (req, res) => {
  const tokenHash = await bcrypt.hash(req.params.token, 10);
  const record = await findResetByHash(tokenHash);

  if (!record || record.expiresAt < new Date()) {
    return res.status(400).json({ error: "الرابط منتهي أو مستخدم" });
  }

  const password = String(req.body?.password ?? "");
  if (password.length < 8) {
    return res.status(400).json({ error: "كلمة المرور ٨ حروف على الأقل" });
  }

  await updatePassword(record.userId, await bcrypt.hash(password, 12));
  await deleteResetToken(record.id);          // استخدام واحد بس
  await destroyAllSessions(record.userId);    // الجلسات القديمة تبطل
  res.json({ ok: true, message: "تم تغيير كلمة المرور" });
});
```

| الخطوة |إيه بنعمله|ليه|
|---|---|---|
| إنشاء الـ token | `randomBytes(32)` | مش ممكن تخمينه |
| التخزين | بصمة bcrypt مش الـ token | لو قاعدة البيانات اترفعت، ما يتستخدمش |
| الانتهاء | ١٥ دقيقة | يقلّل ضرر السرقة |
| الرد | رسالة واحدة للكل | ما نفشيش الإيميلات المسجّلة |
| بعد التغيير | مسح الجلسات | المستخدم القديم يفضل بره |

فكّر في رابط إعادة التعيين زي مفتاح مؤقت لغرفة الفندق: بيشتغل مرة وينتهي بعد ساعة. عشان كده بنخزّن بصمته مش المفتاح نفسه، وبنحط تاريخ انتهاء، وبنمسحه بعد الاستخدام. وأهم قاعدة إن الرد ما بيقولش «الإيميل مش موجود» — لأن ده بيخلي المهاجم يعرف إيميلاتك. حتى لو الإيميل مش موجود، قول «لو مسجّل هنبعت رابط». كمان متطبعش الرابط في السجلات العامة، لأن السجلات بترفع أحيانًا لأنظمة تانية. جرّب تطلب رابط مرتين واستخدم التاني بعد الأول، وهتلاقيه مرفوض — ده بالظبط اللي لازم يحصل.

> 💡 **فكرة:** الرابط نفسه سر — ما تحطّهش في سجلات عامة ولا في URL بيتبعت لموقع تاني عبر `Referer`. ولو حبيت تبعت إيميل فعلي، استخدم `nodemailer` والبريد من متغير بيئة مش من كودك.

- [ ] جرّبت طلبت رابطين لنفس الإيميل، واستخدمت أول واحد، وتأكدت إن التاني ما يشتغلش؟

---

### الدرس 6 — تحديد معدل الطلبات (Rate Limiting)

البوّاب بيعرف إن حد بيجرب ١٠٠ كلمة مرور في دقيقة — ده مش زبون، ده محاول تخمين. الحل مش إننا نزعق، الحل إننا نعدّ المحاولات ونقول «قف ١٥ دقيقة». ده **Rate Limiting**: حد أقصى لعدد الطلبات من نفس العنوان في مدة معينة. بنحطّه على `/login` بقسوة أكتر (٥ محاولات/١٥ دقيقة)، وعلى باقي الـ API براحة أكتر (١٠٠ طلب/١٥ دقيقة). كده بنحمي من تخمين كلمات المرور ومن «زحمة متعمّدة» بتوجّع السيرفر. خليني أعملها معاك بـ `express-rate-limit`.

```bash
npm install express-rate-limit
```

```js
const rateLimit = require("express-rate-limit");

// لو وراك proxy (زي Render/Nginx)، لازم نقول لـ Express يثق في header الصح
app.set("trust proxy", 1);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,   // الدخول الناجح ما بيحسبش
  message: { error: "محاولات كتير — حاول تاني بعد ١٥ دقيقة" }
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "طلبات كتير أوي، استنى شوية" }
});

app.use("/api", apiLimiter);
app.post("/login", loginLimiter, async (req, res) => {
  // منطق الدخول بـ bcrypt.compare زي الدرس 3
  res.json({ ok: true });
});
```

| الإعداد | المعنى |
|---|---|
| `windowMs` | مدة العدّ بالـ millisecond |
| `max` | عدد الطلبات المسموح |
| `skipSuccessfulRequests` | النجاح ما بيُحسبش |
| `standardHeaders` | بيرجّع `RateLimit-*` في الرد |
| `trust proxy` | يقرأ IP الحقيقي ورا الـ proxy |

الـ Rate Limiting بيحميك من حاجتين مختلفتين: تخمين كلمات المرور (Brute Force) واستعمال كلمة مرور مسربة من موقع تاني (Credential Stuffing). في الحالتين المهاجم بيحتاج محاولات كتير، فالعدّ بيوقفه. الـ 429 معناها «طلبات كتير»، ويفضل تحط معاها Retry-After عشان العميل يعرف ينتظر. لو حطّيت حد على كل المسارات، مستخدم حقيقي هيقع في نفس السلة مع المهاجم — عشان كده فرّق بين حد للـ login وحد أوسع للـ API. وجرّب دايمًا تفتح IP العميل من req.ip بعد ما تضيف trust proxy، وإلا هتقفل كل الناس مع بعض.

> 💡 **فكرة:** لو نسيت `trust proxy` على منصة نشر، كل المستخدمين هيظهروا بنفس الـ IP — فتقفل الموقع على أول خمسة ناس وتفتكر إن الموقع اتكسر. راجع السطر ده أول حاجة لو ظهرلك 429 لكل حد.

- [ ] جرّبت دخلت غلط ٥ مرات وشوفت الـ 429، وبعدين دخلت صح وشوفت إن الدخول الناجح ما زادش العدّ؟

---

### الدرس 7 — ترويسات الأمان و CSP

المطعم عنده «قائمة مسموحات» مكتوبة على الباب: مسموح تدخل بس بالأدوات اللي من المطبخ، وممنوع حد يجيب سكربت من بره ويشغّله جوه. المتصفح بيفعل كده بـ **CSP** — ترويسة (Header) بتقول له: «السكربتات والصور والخطوط مسموح منين؟». لو حد حاول يحقن `<script src="...">` (زي اللي اتعلمته في الدرس 2)، المتصفح هيمنعه حتى لو الكود اتكتب. مع CSP فيه ترويسات تانية بيعملها `helmet()` لوحده: `X-Content-Type-Options` يمنع المتصفح يخمّن نوع الملف، و `X-Frame-Options` يمنع حد يحط موقعك في iframe، و `Strict-Transport-Security` يفرض HTTPS.

```js
const helmet = require("helmet");

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'"],          // مفيش inline ولا سكربت خارجي
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'", "data:"],
      "font-src": ["'self'"],
      "object-src": ["'none'"],
      "frame-ancestors": ["'none'"]
    }
  },
  referrerPolicy: { policy: "no-referrer" }
}));
```

ولو عندك سكربت صغير جوه الصفحة محتاجه CSP بدل `'unsafe-inline'`:

```html
<script nonce="قيمة-عشوائية-تتولد-في-كل-طلب">...</script>
```

```js
app.get("/page", (req, res) => {
  const nonce = crypto.randomBytes(16).toString("base64");
  res.setHeader("Content-Security-Policy", `script-src 'self' 'nonce-${nonce}'`);
  res.send(`<script nonce="${nonce}">console.log("مسموح")</script>`);
});
```

| الترويسة | بتحمي من إيه |
|---|---|
| `Content-Security-Policy` | XSS وتحميل سكربتات غريبة |
| `X-Content-Type-Options: nosniff` | خلط أنواع الملفات |
| `X-Frame-Options: DENY` | Clickjacking |
| `Referrer-Policy: no-referrer` | تسريب الروابط والـ reset tokens |
| `Strict-Transport-Security` | فرض HTTPS |

الـ CSP عبارة عن قائمة أوامر للمتصفح: default-src لكل حاجة، script-src للسكربتات، style-src للتنسيق، img-src للصور، و object-src none يعني مفيش Flash أو مكوّن قديم. لو احتجت سكربت صغير جوه الصفحة، استخدم nonce متولّد في كل طلب بدل ما تفتح unsafe-inline. والطريقة الآمنة للتجربة إنك تبدأ بـ Report-Only، تشوف التقارير في Console، وتصلح الصفحة، وبعدين تشغّل الحظر. كمان متخلّيش صفحة HTTPS تحمّل صورة أو سكربت من HTTP — ده اسمه محتوى مختلط والمتصفح هيمنعه. جرّب تشوف الترويسات بـ curl -I وتأكد إن HSTS و X-Frame-Options موجودين.

> 💡 **فكرة:** قبل ما تفعّل CSP بقوة، شغّله في وضع **Report-Only**: `helmet({ contentSecurityPolicy: { reportOnly: true } })` — وافتح Console وشوف إيه اللي بيمنعه. كده تصلح الصفحة بدل ما تكسرها فجأة.

- [ ] جرّبت فتحت موقعك في DevTools → Network → Headers، ولقيت `Content-Security-Policy` و `X-Frame-Options` ظاهرين؟

---

### الدرس 8 — قائمة الفحص والأدوات قبل النشر

قبل أي مطعم يفتح، بيعمل «بروفة الصباح»: الباب مقفول صح؟ الغاز مطفي؟ الكاميرا شغالة؟ الإطفاية جنب الباب؟ المطوّر بيعمل نفس الحاجة بس بـ **قائمة فحص** وأدوات مجانية. الفكرة مش إنك تكون خبير اختبار اختراق — الفكرة إنك تمشي على قائمة قصيرة كل مرة قبل `git push` أو قبل النشر، وتسأل أدوات بسيطة تفحص مكتباتك وترويساتك وأسرارك. لو لقيت حاجة، تصلحها بدل ما تستنى حد يخبرك. ودوّر على الكود بإيدك كمان: `innerHTML`، كلمات مرور مكتوبة، و `debug: true` — دول الثلاثة اللي بيتموا في كل مشروع مبتدئ.

```bash
# افحص مكتباتك ومعرف إن فيها ثغرات معروفة
npm audit
npm audit --omit=dev
npm audit fix

# شوف إيه اللي احتاج تحديث (مكتبات قديمة = خطر)
npm outdated

# افحص ترويسات موقعك بعد النشر
curl -I https://your-site.example

# دور على أسرار مترفعة في Git (ثبّت gitleaks مرة واحدة)
npx gitleaks detect --source . --verbose
```

وقائمة الفحص اللي هتقرأها قبل كل نشر:

```text
[ ] مفيش كلمة مرور أو API key مكتوب في الكود
[ ] .env موجود في .gitignore وما اترفعش
[ ] كلمات المرور متخزنة بـ bcrypt/argon2 بس
[ ] كل مدخلات المستخدم متحقق منها ومتعرضة بـ textContent
[ ] استعلامات SQL كلها بـ ? أو %s
[ ] الجلسات httpOnly + sameSite + secure في النشر
[ ] CSRF token على كل POST/PATCH/DELETE
[ ] Rate limiting على /login
[ ] helmet + CSP مفعّلين
[ ] Debug/AUTO_RELOAD متوقف في النشر
[ ] npm audit ما بيقولش Critical
```

| الأداة | بفحص إيه |
|---|---|
| `npm audit` | ثغرات في المكتبات |
| `curl -I` | الترويسات والـ HTTPS |
| DevTools → Security | شهادة TLS ومحتوى مختلط |
| `gitleaks` | أسرار داخل Git |
| OWASP ZAP | فحص أساسي للـ XSS والـ SQLi |

> 💡 **فكرة:** استخدم أدوات الفحص **على مشاريعك أنت أو بناءً على إذن كتابي بس**. الفحص على موقع حد تاني من غير إذن مش «ممارسة» — ده تعدّي، حتى لو نيتك سليمة.

- [ ] جرّبت شغّلت `npm audit` على مشروع الشهر 7، وقرأت النتيجة، وفحصت ترويسات موقعك بـ `curl -I`؟

---

## 🎯 مشروع الشهر

**الاسم:** «البوابة الآمنة» — طوّر تطبيق الشهر 7 وأضف له:

1. تسجيل ودخول بـ `bcrypt` (مفيش كلمات مرور كنص في `tasks.json` أو أي ملف).
2. `express-session` بـ `httpOnly` و `sameSite` وسر من `.env`.
3. حارس `requireLogin` على كل مسارات المهام، وفحص إن المهمة بتاعة المستخدم اللي دخل.
4. CSRF token على كل طلب غير GET، و `helmet()`، ورسائل خطأ عربية مش بتفضح تفاصيل السيرفر.
5. ملف `.env.example` فيه أسماء المتغيرات بس من غير قيم حقيقية، و`.gitignore` يمنع رفع `.env`.
6. اختبار يدوي: سجّل → دخل → جرّب تفتح مهمة مستخدم تاني → جرّب POST من غير token → سجّل خروج.

الشهر الجاي هنعمل تصميم يحلى قدّام الناس، بس هتفضل العادات دي معاك في كل سطر تكتبه 🔒.
