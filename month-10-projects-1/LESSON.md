# الشهر 10 — مشاريع عملية: بورتفوليو ومهام ولوحة بيانات

**الهدف في نهاية الشهر:** تبني ٣ مشاريع حقيقية بيجمعوا اللي اتعلمته من الشهر 1 لحد دلوقتي: صفحة بورتفوليو، To-Do بسيرفر، ولوحة بيانات من CSV.

> إنت مش بتكتب كود „للتمرين“ دلوقتي — إنت بتبني حاجات هتحطها في سيرتك الذاتية. خلّي كل مشروع صغير، مكتمل، ومشرح.

---

### الدرس 1 — بورتفوليو شخصي: احكي قصتك في صفحة واحدة

تخيل إنك فتحت محل وواجهته أول حاجة بيشوفها الزبون. لو الواجهة مكتوب عليها بس «موجود»، مفيش حد هيسأل إيه اللي بتاعه. كمان البورتفوليو: مش كافي تقول «أنا مطور» — لازم تقول في ٣ أسطر إنت بتعمل إيه، وإيه المشكلة اللي بتحلها، وإزاي تتواصل معاك. خليني أعمل معاك الهيكل: **هيدر** فيه اسمك ولقبك، **قسم تعريف** قصير، **٣ كروت مشاريع** لكل واحد عنوان وشرح دورك والأدوات ورابط الكود، وبعدين **تواصل**. ثلاث مشاريع شرحهم واضح أفضل من عشرين عنوان بس.

| القسم | السؤال اللي بيجاوب عليه | اكتب فيه |
|---|---|---|
| الهيدر | مين إنت؟ | الاسم + „مطور ويب مبتدئ“ |
| التعريف | بتعمل إيه؟ | ٣ أسطر بالعامية الواضحة |
| المشاريع | عملت إيه؟ | ٣ كروت + روابط GitHub |
| التواصل | إزاي أكلّمك؟ | إيميل + LinkedIn |

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بورتفوليو — اسمك</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>اسمك</h1>
    <p>مطوّر ويب — ببني واجهات وتطبيقات صغيرة شغالة فعليًا.</p>
  </header>

  <main>
    <section>
      <h2>مشاريعي</h2>
      <div class="cards">
        <article class="card">
          <h3>مطعم المهام</h3>
          <p>To-Do بـ Express وAPI، فيه إضافة وتعديل وحذف.</p>
          <a href="https://github.com/...">الكود</a>
        </article>
        <article class="card">
          <h3>لوحة بياناتي</h3>
          <p>Python بيحلّل CSV وJS بيرسم النتائج.</p>
          <a href="https://github.com/...">الكود</a>
        </article>
        <article class="card">
          <h3>واجهة مهامي</h3>
          <p>تصميم RTL متجاوب من Figma مع فحص وصولية.</p>
          <a href="https://github.com/...">الكود</a>
        </article>
      </div>
    </section>
  </main>

  <footer><a href="mailto:you@example.com">كلّمني</a></footer>
</body>
</html>
```

```css
body { font-family: "Tajawal", system-ui, sans-serif; margin: 0; background: #f7f9fb; }
header, main, footer { max-width: 900px; margin: auto; padding: 24px; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.card { background: #fff; padding: 20px; border-radius: 14px; border: 1px solid #e5e7eb; }
```

إيه اللي بيخلي البورتفوليو مقنع فعلًا؟ إنك تكتب بصوتك أنت. اكتب تحت كل مشروع: المشكلة اللي واجهتك، إيه اللي عملته، وإيه اللي اتعلمته. متكتبش «خبرة في HTML» — دي كلمة عامة. اكتب «بنيت صفحة عربية متجاوبة فيها ٣ كروت وعدّلت المسافات على الموبايل». والروابط لازم تشتغل: افتح كل رابط في تبويب جديد وتأكد إنه يفتح repo مش صفحة 404. لو مفيش صور، استخدم تدرّج CSS أو رسم بسيط بـ SVG زي ما اتعلمت في الشهر 9. وجرّب تعرض الصفحة على زميل واسأله: «إيه فهمت عنّي من أول ٥ ثواني؟» — إجابته ميزانك الحقيقي.

> 💡 **فكرة:** لو مفيش صور عندك، استخدم تدرّج لوني بالـ CSS كخلفية للهيدر (`linear-gradient`) — أهم من الصورة إن الصفحة تفتح بسرعة وتقرأ بوضوح.

- [ ] جرّبت كتبت ٣ بطاقات مشاريع، وكل بطاقة فيها „إنت عملت إيه بالظبط“ مش بس اسم المشروع؟

---

### الدرس 2 — To-Do بسيرفر: من جيبك للدفتر المشترك

في الشهر 2 المهام كانت مكتوبة في `localStorage` — زي ورقة في جيبك: أي جهاز تفتحه لاقي نسخة مختلفة. دلوقتي بنحطّ الورقة في «دفتر المطعم» على السيرفر: أي جهاز يفتح الصفحة يشوف نفس المهام. الفكرة بسيطة: الواجهة بتبعت `fetch`، والسيرفر بيقرأ ويكتب ملف `data/tasks.json`. عشان البيانات تفضل بعد إعادة التشغيل، بنستخدم `fs` بدل مصفوفة في الذاكرة. ولازم نرتب「التنافس」: لو طلبين كتبوا في نفس اللحظة، بنكتب الملف كله مرة واحدة بـ `writeFileSync` (كافي لمشروع تعليمي صغير). أكبر درس هنا: الـ front-end والـ back-end بيتكلموا بـ JSON، والـ Status بيفرق بين نجاح وغلط.

```js
// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.static("public"));
app.use(express.json());

const FILE = path.join(__dirname, "data", "tasks.json");
fs.mkdirSync(path.dirname(FILE), { recursive: true });
if (!fs.existsSync(FILE)) fs.writeFileSync(FILE, "[]", "utf8");

const read = () => JSON.parse(fs.readFileSync(FILE, "utf8"));
const write = (tasks) => fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2), "utf8");

app.get("/api/tasks", (req, res) => res.json(read()));

app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title) return res.status(400).json({ error: "اكتب عنوان" });
  const tasks = read();
  const task = { id: Date.now(), title, done: false };
  tasks.push(task);
  write(tasks);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const tasks = read();
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "مش موجودة" });
  task.done = Boolean(req.body?.done);
  write(tasks);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  write(read().filter(t => t.id !== Number(req.params.id)));
  res.status(204).end();
});

app.listen(3000, () => console.log("شغال على 3000"));
```

```js
// public/app.js — جزء التحديث
async function toggle(id, done) {
  const res = await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done })
  });
  if (!res.ok) alert("ما اتعدّلتش، حاول تاني");
  await loadTasks();
}
```

| قبل (الشهر 2) | دلوقتي (الشهر 10) |
|---|---|
| `localStorage` | ملف على السيرفر |
| نسخة لكل جهاز | نسخة واحدة للكل |
| مفيش Status codes | 201 / 400 / 404 |

جرّبت قبل كده تفتح نفس التطبيق من جهازين؟ في `localStorage` كل جهاز عنده نسخة، بس هنا الدفتر واحد. عشان كده لازم تتعامل مع حالتين إضافيتين: التحميل والخطأ. لو السيرفر بطيء، اظهر كلمة «جاري التحميل...»، ولو الـ fetch فشل، اظهر رسالة بدل ما الصفحة تفضل فاضية. كمان زر الحذف غالبًا بنحط له confirm() عشان المستخدم ما يمسحش بالغلط — زي ما عملنا في الشهر 2. وجرّب تفتح نافذتين وتضيف من واحدة وتعمل Refresh للتانية، هتلاقي المهمة وصلت. دي اللحظة اللي هتحس فيها إنك بتبني تطبيق حقيقي مش مجرد ملفات على جهازك.

> 💡 **فكرة:** لو حذفت مهمة بالـ DELETE، المتصفح ما هيوريكش رسالة لأن الرد 204 فاضي — ده طبيعي. اسمح الرد وحدّث القائمة بـ `loadTasks()` بدل ما تستنى نص من السيرفر.

- [ ] جرّبت فتحت المشروع من متصفحين مختلفين، وضيفت مهمة من واحد ولقيتها في التاني؟

---

### الدرس 3 — لوحة بيانات: من CSV لرسم بياني في المتصفح

المطعم بيكتب كل طلب في دفتر (CSV). لوحة التحكم هي «شاشة المطبخ» اللي بتقول لك: إيه الأكثر طلبًا؟ إيه إجمالي المبيعات؟ إنت عملت حاجة شبهها في الأسبوع 3 بـ pandas، وفي الشهر 7 بعت JSON من سيرفر. دلوقتي بنوصلهم: `data.csv` → `analyze.py` → `stats.json` → مسار `/api/stats` → JS يرسم شرائط بـ CSS من غير مكتبة رسوم. كده دورة كاملة: بيانات، تحليل، API، وعرض. احتفظ بالأرقام مكتوبة جنب كل شريط — الرسم من غير أرقام بيجمّل بس ما بيقنعش.

```python
# analyze.py
import pandas as pd, json

df = pd.read_csv("data.csv", encoding="utf-8")
by_cat = df.groupby("category")["price"].sum().sort_values(ascending=False)

stats = {
    "total": int(df["price"].sum()),
    "count": len(df),
    "top": {"name": str(by_cat.index[0]), "value": int(by_cat.iloc[0])},
    "categories": [
        {"name": str(name), "value": int(value)} for name, value in by_cat.items()
    ]
}

with open("stats.json", "w", encoding="utf-8") as f:
    json.dump(stats, f, ensure_ascii=False, indent=2)
print("تم توليد stats.json")
```

```js
// في server.js
app.get("/api/stats", (req, res) => {
  res.sendFile(path.join(__dirname, "stats.json"));
});
```

```js
// في public/stats.js
const res = await fetch("/api/stats");
const stats = await res.json();
const box = document.querySelector("#bars");
const max = Math.max(...stats.categories.map(c => c.value), 1);

stats.categories.forEach(c => {
  const row = document.createElement("div");
  row.className = "bar-row";

  const label = document.createElement("span");
  label.textContent = c.name;                 // زي ما اتعلمنا: textContent مش innerHTML

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.width = `${(c.value / max) * 100}%`;

  const value = document.createElement("strong");
  value.textContent = c.value.toLocaleString("ar-EG");

  row.append(label, bar, value);
  box.append(row);
});
```

| الخطوة | الأداة | النتيجة |
|---|---|---|
| البيانات | `data.csv` | صفوف التكلفة والفئة |
| التحليل | `analyze.py` + pandas | `stats.json` |
| النقل | `/api/stats` | JSON للمتصفح |
| العرض | JS + CSS bars | لوحة مرئية |

البيانات الحقيقية مش دايمًا نظيفة: ساعات فيه صف ناقص، أو تاريخ مكتوب غلط، أو فئة فيها مسافة زيادة. قبل التحليل، جرّب تطبع `df.head()` و `df.dtypes` عشان تعرف إيه اللي داخل عندك. ولو مفيش بيانات، اللوحة ما تنهارش — اكتب رسالة «مفيش بيانات لسه» بدل ما `by_cat.index[0]` يرمي خطأ. كمان الرسم الشريطي لازم يكون مفهوم لقارئ الشاشة: اكتب جنب كل شريط اسم الفئة والقيمة كنص، زي ما عملنا بـ textContent. جرّب تزيد صفًا في CSV وتشغّل analyze.py تاني، وشوف الشرائط اتحدّثت من غير ما تلمس JS.

> 💡 **فكرة:** لو `stats.json` مش موجود لما السيرفر يفتح، شغّل `python analyze.py` أولًا أو اكتب مسار `/api/stats` يردّ بـ `[]` بدل ما يكسر الصفحة. اللوحات الجيدة بتتعامل مع „مفيش بيانات“ بهدوء.

- [ ] جرّبت شغّلت `analyze.py`، فتحت `/api/stats`، وشوفت الشرائط مرتبة تنازليًا والأرقام مكتوبة جنبها؟

---

### الدرس 4 — اربط الثلاثة في يوم واحد: تنظيم واختبار وتسليم

المطعم قبل الافتتاح بيعمل بروفة كاملة: يفتح الباب، يطلب، يستلم، يدفع، ويقفل. كمان إنت قبل ما تقول «خلصت» لازم تشغّل المشروع من الصفر وتجرّب كل خطوة. التنظيم نفسه بيفرق: مجلد لكل مشروع، `package.json` فيه أوامر قصيرة، و`.gitignore` يمنع رفع `node_modules` والبيانات الخاصة. والـ README هو «كرت الوصفة» اللي بيقول لأي حد إزاي يشغّل المشروع في سطرين. اختبارك مش محتاج أدوات: افتح المتصفح، جرّب المسارات بـ `curl`، وجرّب الموبايل من DevTools، وجرّب الكيبورد. لو حاجة وقفت، اكتبها في README تحت „مشاكل معروفة“ بدل ما تتجاهلها.

```json
{
  "scripts": {
    "start": "node server.js",
    "analyze": "python analyze.py",
    "test:api": "curl http://localhost:3000/api/tasks"
  }
}
```

```bash
npm start
curl -i http://localhost:3000/api/tasks
curl -i -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" -d '{"title":"اختبار"}'
```

```md
# مطعم المهام

تطبيق To-Do بـ Express وواجهة HTML/JS.

## التشغيل
npm install
npm start
افتح http://localhost:3000

## المسارات
| Method | Path | الوظيفة |
|---|---|---|
| GET | /api/tasks | كل المهام |
| POST | /api/tasks | إضافة |
| PATCH | /api/tasks/:id | تعديل الحالة |
| DELETE | /api/tasks/:id | حذف |

## مشاكل معروفة
- البيانات في ملف JSON، مش قاعدة بيانات (هنتطوّر في الشهر 11).
```

| الفحص | الأمر / الطريقة | النتيجة المتوقعة |
|---|---|---|
| السيرفر شغال | `npm start` | رسالة „شغال على 3000“ |
| المسارات | `curl -i ...` | Status 200 |
| الواجهة | فتح الصفحة | المهام ظاهرة |
| الموبايل | DevTools → device | التصميم مش مكسور |
| الكيبورد | Tab + Enter | كل زر reachable |

البروفة قبل التسليم بسيطة: افتح Terminal، شغّل npm start، افتح المتصفح، جرّب كل زر، وجرّب المسارات بـ curl. لو حاجة ماشتغلتش، اكتبها في README تحت «مشاكل معروفة» بدل ما تتجاهلها. والـ git commit الصغير بعد كل خطوة ناجحة بيخلّيك ترجع لآخر نقطة سليمة لو حاجة انكسرت. جرّب كمان تشيل node_modules وترفع المشروع من الصفر على جهاز تاني أو مجلد جديد: لو `npm install` و `npm start` شغّلوا المشروع، معناها إن README كامل. دي بالظبط اللي بيقنع أصحاب القرار لما يفتحوا repo بتاعك.

> 💡 **فكرة:** اعمل `git commit` صغير بعد كل خطوة نجحت. لو حاجة انكسرت بعدين، ترجع لآخر نقطة سليمة في ثانية بدل ما تضيع ساعتين تفتكر إيه اللي غيّرته.

- [ ] جرّبت شغّلت الثلاث مشاريع من الصفر في يوم واحد، وكتبت README لكل واحد؟

---

### الدرس 5 — صفحة هبوط (Landing Page): أول ٥ ثوانٍ

لو الزبون دخل المطعم ومفيش لوحة مكتوب عليها «إنت هنا وتقدر طلب إيه»، هيقف مش عارف يبدأ. صفحة الهبوط هي اللوحة دي بالظبط: أول شاشة قبل أي تمرير (**Above the Fold**) لازم تقول ٣ حاجات: إنت بتقدّم إيه، ليه يهتم، وإيه يعمل دلوقتي (زر **CTA** زي «جرّب المشروع»). بعدين تحط دليل بسيط: ٣ خطوات، أو مميزات، أو آراء ناس (حتى لو من زملاء). متحطش ٥ أزرار في نفس الشاشة — الزبون اللي عنده خيارات كتير بيختار ولا حاجة. اكتب العنوان بصيغة نتيجة مش وصف: «نظّم مهامك في ٣ دقائق» أقوى من «تطبيق مهام».

```html
<section class="hero">
  <p class="eyebrow">تطبيقك الصغير لتنظيم اليوم</p>
  <h1>نظّم مهامك في ٣ دقائق</h1>
  <p class="lead">واجهة عربية بسيطة، وسيرفر بيحفظ كل حاجة، وتقدر تشوفها من أي جهاز.</p>
  <a class="btn" href="#demo">جرّب المشروع</a>
  <a class="link" href="#how">شوف إزاي بيشتغل</a>
</section>

<section id="how" class="steps">
  <h2>٣ خطوات بس</h2>
  <ol>
    <li>افتح الصفحة</li>
    <li>اكتب مهمتك</li>
    <li>خلّيها مكتملة 👍</li>
  </ol>
</section>
```

```css
.hero { padding: 72px 24px; text-align: center; background: linear-gradient(135deg, #ccfbf1, #f7fbfb); }
.hero h1 { font-size: clamp(2rem, 6vw, 3.5rem); margin: 8px 0; line-height: 1.2; }
.lead { color: #5f6b6b; max-width: 620px; margin: 0 auto 24px; }
.btn { display: inline-block; background: #0f766e; color: #fff; padding: 14px 28px; border-radius: 12px; text-decoration: none; }
.link { margin-inline-start: 16px; }
.steps { max-width: 700px; margin: auto; padding: 40px 24px; }
```

| العنصر | المطلوب |
|---|---|
| العنوان | نتيجة واضحة في سطر |
| الوصف | جملة واحدة، من غير مصطلحات |
| الزر | فعل واحد بس بارز |
| الدليل | ٣ خطوات أو ٣ كروت |

أول سطر في صفحة الهبوط هو الأغلى: الزبون بيقرره في ثانية. اكتبه كنتيجة («نظّم مهامك في ٣ دقائق») مش كوصف («تطبيق مهام»). وتحته جملة واحدة بتقول ليه يهتم، وبعدين زر واحد بارز. متحطش ٣ أزرار متنافسين في نفس الشاشة — حتى الزر التاني خلّيه رابط هادئ تحت. ولو معاك آراء ناس، اكتب جملة واحدة منهم باسمهم، بس ما تخترعش. جرّب تغيّر العنوان واسأل ٣ ناس «إيه الموقع ده؟» بعد ما يشوفوه ٥ ثواني؛ لو قالوا نفس اللي قصده، العنوان نجح.

> 💡 **فكرة:** جرّب تقرأ العنوان والزر بس بعد ما تغمض عينيك وتفتحهم تاني — لو عرفت في ثانية إيه الموقع و إيه المطلوب منك، الصفحة نجحت.

- [ ] جرّبت كتبت عنوانًا جديدًا لمشروعك وخليت زر واحد فقط في أول شاشة؟

---

### الدرس 6 — مدونة بسيطة بـ Markdown

المطعم بيكتب „وصفات اليوم“ على لوحة صغيرة: نص عادي وعناوين ونقاط — مش صفحة مصمّمة كل مرة. **Markdown** هو اللغة الخفيفة دي: تكتب `# عنوان` و `- نقطة` بدل ما تكتب HTML. بنحفظ المقالات في ملفات `.md`، وبعدين السيرفر يقرأهم ويحوّلهم لـ HTML بـ `marked`. المشروع ده بيعلّمك ٣ حاجات: قراءة ملفات، تحويل نص، وعرض محتوى ديناميكي. ولو المقالات منك أنت، التحويل آمن؛ لو سمحت للناس تكتب مقالات، لازم تنظّف الـ HTML الناتج بمكتبة زي `DOMPurify` قبل العرض (زي ما اتعلمت في الشهر 8 عن XSS).

```bash
npm install marked gray-matter
```

```js
// posts.js
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const { marked } = require("marked");

const POSTS = path.join(__dirname, "posts");

function listPosts() {
  return fs.readdirSync(POSTS)
    .filter(f => f.endsWith(".md"))
    .map(file => {
      const raw = fs.readFileSync(path.join(POSTS, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title || file,
        date: data.date || "",
        html: marked.parse(content)
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

app.get("/blog", (req, res) => {
  const links = listPosts()
    .map(p => `<li><a href="/blog/${p.slug}">${p.title}</a> <small>${p.date}</small></li>`)
    .join("");
  res.send(`<h1>مدونتي</h1><ul>${links}</ul>`);
});

app.get("/blog/:slug", (req, res) => {
  const post = listPosts().find(p => p.slug === req.params.slug);
  if (!post) return res.status(404).send("المقال مش موجود");
  res.send(`<article><h1>${post.title}</h1>${post.html}</article>`);
});
```

```md
<!-- posts/hello.md -->
---
title: أول مقال لي
date: 2026-11-27
---

# أهلاً

دي أول مشاركة لي. هكتب هنا عن إزاي بنيت تطبيق المهام.
```

| الملف | الوظيفة |
|---|---|
| `posts/*.md` | المحتوى |
| `gray-matter` | يقرأ العنوان والتاريخ |
| `marked` | بيحوّل Markdown لـ HTML |
| `/blog` | قائمة المقالات |

المقالات عربية ومكتوبة بـ Markdown يعني تقدر تعدّلها من أي محرر من غير قاعدة بيانات. الـ front matter بين العنوان والتاريخ بنقرأه بـ gray-matter، و marked بيحوّل النص لـ HTML. لو سمحت للناس تكتب مقالات، لازم تنظّف الـ HTML الناتج بمكتبة زي DOMPurify قبل ما تحطّه في الصفحة — ده نفس درس الـ XSS في الشهر 8. وجرّب تضيف مقال جديد من غير ما تلمس الكود: اكتب ملف .md، اعمل Refresh لصفحة /blog، ولقيته في القائمة. لو الصفحة مفيش فيها مقالات، اكتب «لسه مفيش مقالات» بدل صفحة فاضية.

> 💡 **فكرة:** ابدأ بـ ٣ مقالات قصيرة عن مشاريعك: «إزاي بنيت To-Do»، «إيه اللي اتعلمته من الـ API»، «إزاي صممت الواجهة». المحتوى الصغير الواضح بيقول للمقابل إنك فاهم مش بس حافظ.

- [ ] جرّبت أضفت مقال `.md` جديد وشوفت إنه ظهر في القائمة واتفتح من غير ما تلمس الكود؟

---

### الدرس 7 — متتبّع المصاريف: بيانات تدخل وتخرج

تخيل الصندوق الصغير في المطعم: كل يوم بتكتب فيه «قهوة ١٥ جنيه، مواصلات ١٠». لو ما كتبتش، آخر الشهر ما تعرفش إيه اللي حصل. متتبّع المصاريف بيعمل كده بس في المتصفح: فورم فيه المبلغ والفئة والتاريخ، بنحفظه في `localStorage`، بنرسم إجمالي بسيط، وبنقدر نصدّر CSV عشان نحلّله بـ pandas زي الأسبوع 3. دي دورة كاملة تانية: إدخال → تخزين → عرض → تحليل. خلّي المبلغ رقم موجب، والتاريخ من نوع `date` عشان المتصفح يتحقق من الصيغة لوحده.

```html
<form id="expense-form">
  <label for="amount">المبلغ</label>
  <input id="amount" type="number" min="0.01" step="0.01" required>

  <label for="category">الفئة</label>
  <select id="category">
    <option value="أكل">أكل</option>
    <option value="مواصلات">مواصلات</option>
    <option value="أخرى">أخرى</option>
  </select>

  <label for="date">التاريخ</label>
  <input id="date" type="date" required>
  <button type="submit">إضافة</button>
</form>
<p id="total"></p>
<button id="export" type="button">صدّر CSV</button>
```

```js
const KEY = "expenses";
const read = () => JSON.parse(localStorage.getItem(KEY) || "[]");

document.querySelector("#expense-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const items = read();
  items.push({
    amount: Number(document.querySelector("#amount").value),
    category: document.querySelector("#category").value,
    date: document.querySelector("#date").value
  });
  localStorage.setItem(KEY, JSON.stringify(items));
  e.target.reset();
  showTotal();
});

function showTotal() {
  const sum = read().reduce((acc, x) => acc + x.amount, 0);
  document.querySelector("#total").textContent = `الإجمالي: ${sum.toFixed(2)} جنيه`;
}

document.querySelector("#export").addEventListener("click", () => {
  const lines = ["amount,category,date", ...read().map(x =>
    `${x.amount},${x.category},${x.date}`)];
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "expenses.csv";
  a.click();
});

showTotal();
```

```python
# analyze_expenses.py — نفس فكرة الأسبوع 3
import pandas as pd
df = pd.read_csv("expenses.csv", encoding="utf-8-sig")
print(df.groupby("category")["amount"].sum().sort_values(ascending=False))
```

| المرحلة | الأدوات |
|---|---|
| إدخال | HTML form + JS |
| تخزين | `localStorage` |
| عرض | `reduce` + `textContent` |
| تحليل | pandas + `utf-8-sig` |

نوع الحقل في HTML بيحميك من أخطاء كتير: type=number بيمنع الكلام، min=0.01 بيمنع الصفر والسالب، و type=date بيفتح تقويم جاهز. بس لازم تحقق كمان في JS لأن المتصفح مش كافي لوحده. الـ localStorage محدود بحجم صغير، فمش مناسب لآلاف المصاريف — كافي لمشروع تعليمي، ولو كبرت هنتقل لـ SQLite زي الشهر 11. والـ BOM في أول CSV بيخلي Excel يقرأ العربية صح؛ جرّب تشيله وفتح الملف وشوف الفرق. وبعد التصدير، شغّل analyze_expenses.py وشوف الإجمالي مطابق للي ظاهر في الصفحة — دي أقوى إجابة على سؤال «البيانات صح؟».

> 💡 **فكرة:** الـ `\uFEFF` في أول CSV اسمه BOM — بيخلي Excel يقرأ الحروف العربية صح بدل ما يطلع 😩. راجعه لو فتحت الملف ولقيت كلام مقلوب.

- [ ] جرّبت أضفت ٣ مصاريف، صدّرت CSV، وفتحته بـ pandas وشوفت الإجمالي مطابق؟

---

### الدرس 8 — التوثيق والفيديو التعريفي

المطعم ممكن يكتب وصفة مضبوطة، بس لو الزبون ما شافش طبق واحد بيجي قدامه، هيفضل متردد. التوثيق هو الوصفة، والفيديو القصير هو „الطبق قدّامك“. اكتب README فيه: اسم المشروع، جملة وصف، خطوات التشغيل، صور بالكلام للهيكل (شجرة مجلدات)، المسارات أو الميزات، و„إيه اللي اتعلمته“. وبعدين سجّل ٦٠–٩٠ ثانية من شاشتك: افتح المشروع → ضيف مهمة → اعمل Refresh → اعرض لوحة البيانات. اكتب السكربت قبل التسجيل عشان ما تتلغبطش. الفيديو مش محتاج مونتاج فخم — وضوح وسرعة أهم.

```md
# مطعم المهام 🎬

تطبيق To-Do عربي بـ Express وواجهة HTML/JS. المهام محفوظة في ملف JSON.

## التشغيل
1. `npm install`
2. `npm start`
3. افتح `http://localhost:3000`

## الهيكل
webapp/
├── server.js        # المسارات والـ API
├── data/tasks.json  # البيانات
└── public/          # الواجهة
    ├── index.html
    ├── style.css
    └── app.js
```

```text
سكربت الفيديو (٧٥ ثانية):
٠٠:٠٠  "أهلاً، ده تطبيق المهام اللي بنيته..."
٠٠:١٠  افتح localhost:3000
٠٠:٢٠  اكتب مهمة جديدة واضغط إضافة
٠٠:٣٠  اعمل Refresh ووري إن المهمة لسه موجودة
٠٠:٤٥  افتح /api/tasks ووري الـ JSON
٠١:٠٠  "البيانات محفوظة على السيرفر، مش بس في المتصفح."
```

| القسم في README | إيه يكتب فيه |
|---|---|
| الوصف | جملة واحدة |
| التشغيل | ٣ أوامر بالكثير |
| الهيكل | شجرة مجلدات |
| الميزات | ٤ نقاط |
| التطوير القادم | قاعدة بيانات + حسابات |

> 💡 **فكرة:** اقرأ README بصوت عالي لزميل واطلب منه يشغّل المشروع من غير ما يسألك. لو سأل في خطوة، معناها الخطوة دي ناقصة — أضفها وخلاص.

- [ ] جرّبت كتبت README كامل وسجّلت ٦٠ ثانية من غير مونتاج، وفهمها زميلك من غير مساعدة؟

---

## 🎯 مشروع الشهر

**الاسم:** «الثلاثية» — سلّم ٣ مجلدات منفصلة في GitHub:

1. `portfolio/` — صفحة تعريف بـ ٣ بطاقات مشاريع وروابط شغالة.
2. `task-app/` — To-Do بسيرفر يحفظ في `tasks.json` + واجهة بـ `fetch`.
3. `dashboard/` — `data.csv` + `analyze.py` + `/api/stats` + شرائط CSS.

ومع كل مجلد: `README.md` فيه خطوات التشغيل، وفيديو قصير أو سكربت وصف، و`.gitignore` نضيف. لو حاجة وقفت معاك، ابعتلي اسم المجلد والرسالة اللي ظهرت وهكمّل معاك خطوة بخطوة 🚀.
