# الشهر 7 — تطبيقات الويب (Node + Express والـ APIs)

**الهدف في نهاية الشهر:** تبني «مطعم» شغال على الإنترنت: سيرفر بيقدّم صفحتك، وAPI بيكلّمها، وصفحة بتقرأ وتكتب بيانات حقيقية بدل الـ `localStorage`.

> إنت وصلت هنا بعد ما اتعلمت HTML وCSS وJS وPython والأمن والتصميم. الشهر ده بنجمعهم في حاجة واحدة: ويب أب.

---

### الدرس 1 — إيه الفرق بين صفحة وويب أب؟ (Node + Express)

تخيل إنك لسه بتطبخ في البيت: تفتح `index.html` بالدبل كليك، والصفحة تظهر لك وحدك على جهازك. ده كان شغلنا في الشهر الأول. دلوقتي إنت عايز أي حد في أي مكان يفتح صفحتك في أي وقت — يعني محتاج «مطبخ شغال» طول اليوم. المطبخ ده اسمه **الخادم (Server)**. و**Node.js** هو الكهرباء اللي بتشغّل المطبخ ده بلغة JavaScript اللي إنت عارفها من الشهر التاني. أما **Express** فهو النادل المنظّم: بياخد طلب الزبون، يفهم هو عايز إيه، ويقول للمطبخ يرد إيه. لو Express مش موجود هتكتب كل التفاصيل بيدك — زي ما تكون بتغسل الأطباق بنفسك بعد كل طلب. خليني أعمل معاك أول سيرفر في ٥ دقائق.

**الخطوات العملية:** نزّل Node.js من `nodejs.org` واختار نسخة LTS (الطويلة الأمد). افتح Terminal واكتب `node -v` و `npm -v` — لو ظهر رقم، تمام. اعمل مجلد `webapp`، ادخله، واكتب `npm init -y` (ده بيعمل `package.json` = بطاقة تعريف المشروع). بعدين `npm install express`. دلوقتي افتح المجلد في VS Code واعمل ملف `server.js`.

```js
// server.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>أهلاً! السيرفر شغال 🎉</h1>");
});

app.listen(PORT, () => {
  console.log(`السيرفر شغال على http://localhost:${PORT}`);
});
```

شغّله بـ `node server.js` وافتح المتصفح على `http://localhost:3000`. الـ `req` هو ورقة الطلب اللي جاية من المتصفح، والـ `res` هو الورقة اللي راجعة منه. الـ `app.get("/", ...)` معناها: «لو حد طلب الصفحة الرئيسية، ردّ بالكلام ده». الـ `listen` معناها: «افتح الباب على المنفذ 3000 واسمع الطلبات».

| المصطلح | المعنى البسيط |
|---|---|
| `node -v` | بيفحص إن Node متثبّت. |
| `npm install express` | بينزّل «النادل» لمجلد المشروع. |
| `req` / `res` | الطلب / الرد. |
| `localhost:3000` | عنوان المطبخ على جهازك. |
| `PORT` | رقم الباب؛ بناخده من المتغير لو موقع النشر حطّه. |

قوللي إيه الفرق اللي لاحظته بين فتح ملف HTML بالدبل كليك وبين فتحه من السيرفر؟ في الأول المتصفح بيقرأ الملف من جهازك، وفي التاني بيبعت طلب للخادم ويرجّع لك الرد. جرّب تفتح Terminal وتشوف الرسالة اللي بتظهر لما الطلب يدخل. لو السيرفر ما افتحش، غالبًا المنفذ 3000 مستخدم من برنامج تاني — غيّر PORT لـ 3001 وجرّب تاني. كمان جرّب تفتح الرابط من جهاز تاني في نفس الشبكة بعنوان IP بتاع الكمبيوتر بدل localhost، وهتلاقي الصفحة ظهرت فعلًا. كده فهمت إن السيرفر مش سحر، ده برنامج بيستنى على باب وبيرد لما حد يطلب.

> 💡 **فكرة:** لو غيّرت الكود والصفحة ما اتغيرتش، ده طبيعي — السيرفر بيقرأ الملف مرة واحدة عند التشغيل. إما أعد التشغيل، أو ثبّت `nodemon` واكتب `npx nodemon server.js` فيشوف التغييرات لوحده.

- [ ] جرّبت شغّلت السيرفر، فتحت `localhost:3000`، وغيّرت نص الرد وشوفت النتيجة بنفسك؟

---

### الدرس 2 — الـ REST API: اللغة اللي المتصفح والسيرفر بيتكلموها

المطعم ليه «قائمة طلبات» مكتوبة بطريقة متفق عليها: الزبون يقول «هات القائمة» (GET)، «ضيف طلب» (POST)، «عدّل الطلب» (PATCH)، أو «الغي الطلب» (DELETE). النادل مش محتاج يسأل كل مرة «قصدك إيه؟» لأن الورقة نفسها فيها الفعل. ده بالظبط الـ **REST API**: طريقة منظّمة لترتيب الطلبات والردود. «الموارد» (Resources) هي الأشياء اللي بنتعامل معاها — زي المهام `/api/tasks`. وكل فعل له رقم نتيجة: 200 نجاح، 201 حاجة اتضافت، 400 غلط من الزبون، 404 مش موجودة، 500 خلل في المطبخ. إنت شفت الـ `fetch` في الشهر التاني؛ دلوقتي هتبعت طلب لسيرفر حقيقي بدل ما تقرأ ملف.

ضيف السطر ده بعد `app = express()` عشان السيرفر يفهم JSON:

```js
app.use(express.json());

let tasks = [
  { id: 1, title: "أذاكر JavaScript", done: false }
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "المهمة مش موجودة" });
  res.json(task);
});

app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title) return res.status(400).json({ error: "اكتب عنوان للمهمة" });
  const task = { id: Date.now(), title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "المهمة مش موجودة" });
  task.done = Boolean(req.body?.done);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id !== Number(req.params.id));
  res.status(204).end();
});
```

دلوقتي جرّب من المتصفح في Console:

```js
const res = await fetch("/api/tasks", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "أكتب مشروع الشهر" })
});
console.log(res.status, await res.json());
```

| الفعل | المسار | المعنى |
|---|---|---|
| GET | `/api/tasks` | هات كل المهام. |
| GET | `/api/tasks/1` | هات مهمة واحدة بالـ ID. |
| POST | `/api/tasks` | ضيف مهمة جديدة. |
| PATCH | `/api/tasks/1` | عدّل حالة مهمة. |
| DELETE | `/api/tasks/1` | امسح مهمة. |

خليني أشرح لك ليه الـ Status مهم جدًا: المتصفح مش بيقرأ الكلام بس، بيقرأ رقم الحالة الأول. لو الـ POST رجع 201 معناه إن الحاجة اتضافت فعلًا، ولو رجع 400 معناه إن المدخلات غلط ومحتاج تعدّلها، ولو 404 معناه إن المسار أو الـ ID غلط. جرّب تفتح DevTools → Network وتضغط على الطلب، هتلاقي Status وHeaders وResponse واضحة قدّامك. دي أحسن طريقة تتعلم بيها الـ API: شوف الطلب اللي بعتته والرد اللي جالك بعينك. لو حاجة ما فهمتهاش، اكتب الـ Status هنا في الحاشية وارجع لها في الشهر 8 لما نتكلم عن الأخطاء.وتجنّب تخمين الـ Status: اختار الرقم اللي بيوصف الحقيقة.

> 💡 **فكرة:** `req.params` فيه الـ ID اللي بعد `/`، و `req.query` فيه اللي بعد `?` زي `?done=true`، و `req.body` فيه البيانات اللي بعتها في الـ POST. لو لخّيت بينهم، اطبعهم في Console وهتلاقي الفرق فورًا.

- [ ] جرّبت بعت POST من Console وشوفت الـ 201، وجرّبت ID غلط وشوفت الـ 404؟

---

### الدرس 3 — قدّم صفحتك من السيرفر (Static files والربط بـ fetch)

لحد دلوقتي المطبخ بيطبّخ بس، والزبون لسه واقف بره. لازم السيرفر يقدّم القائمة كمان — يعني يبعت `index.html` و `style.css` و `app.js` للمتصفح. قبل كنا بنفتح الملف بالدبل كليك؛ دلوقتي بنحطّهم في مجلد `public` ونقول لـ Express: «أي حاجة جوه المجلد ده، قدّمها زي ما هي». ده اسمه **static files** — ملفات مش بنغيّرها في السيرفر، بنبعتها كما هي. النظام كده: `server.js` = المطبخ والـ API، و `public/` = الواجهة اللي الزبون بيشوفها. المتصفح بعدين بيطلب المهام من نفس السيرفر بـ `fetch("/api/tasks")` — ولأن العنوان نفسه، مفيش حاجة نكتب `http://...` كاملة.

اعمل الهيكل ده:

```text
webapp/
├── server.js
├── package.json
└── public/
    ├── index.html
    ├── style.css
    └── app.js
```

في `server.js` ضيف السطر ده **قبل** مسارات الـ API:

```js
app.use(express.static("public"));
```

وفي `public/index.html`:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مهامي</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>مهامي</h1>
  <form id="task-form">
    <input id="task-title" placeholder="مهمة جديدة" required>
    <button type="submit">إضافة</button>
  </form>
  <ul id="task-list"></ul>
  <script src="app.js"></script>
</body>
</html>
```

وفي `public/app.js`:

```js
const list = document.querySelector("#task-list");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");

async function loadTasks() {
  const res = await fetch("/api/tasks");
  if (!res.ok) throw new Error("السيرفر ما ردّش");
  const tasks = await res.json();
  list.replaceChildren();
  tasks.forEach(task => {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", async () => {
      await fetch(`/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: box.checked })
      });
    });
    label.append(box, document.createTextNode(" " + task.title));
    li.append(label);
    list.append(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  input.value = "";
  await loadTasks();
});

loadTasks();
```

| قبل كده (الشهر 2) | دلوقتي (الشهر 7) |
|---|---|
| `localStorage.setItem` | `fetch("/api/tasks", { method: "POST" })` |
| المهام على جهاز واحد | المهام على السيرفر |
| مفيش سيرفر | `node server.js` |

لو فتحت DevTools → Network وهي بتحمل الصفحة، هتلاقي ثلاث طلبات: index.html و style.css و app.js. دول الـ static files اللي السيرفر قدّمها كما هي من غير ما يعدّل فيها. لاحظ إن المتصفح بيحفظهم في الكاش أحيانًا، فلو غيّرت CSS ومفيش تغيير ظاهر، اعمل Hard Refresh (Ctrl+F5). وفكرة الـ same-origin بسيطة: لما الصفحة والـ API على نفس العنوان والمنفذ، تقدر تكتب fetch مع المسار النسبي فقط. لو يبقى على دومين تاني، محتاج CORS — وهنتكلم عنه في الشهر 11. جرّب كمان تفتح /api/tasks في تبويب لوحدك: هتلاقي JSON نقي، ده اللي الـ JS بيقرأه ويحوّله لعناصر في الصفحة.

> 💡 **فكرة:** لاحظ إننا ما استخدمش `innerHTML` — زي ما اتعلمنا في الشهر 4، بنبني العناصر بـ `createElement` و `textContent`. كده أي كلام يكتبه المستخدم هيظهر ككلام، مش كأوامر.

- [ ] جرّبت فتحت `localhost:3000`، ضيفت مهمة، وعمّلت Refresh ولقيت المهمة لسه موجودة؟

---

### الدرس 4 — Flask: نفس الفكرة بلغة Python (والـ middleware)

خليني أطمنك: لو قلبك كان مع Python من الشهر الثالث، مش محتاج تسيبه. المطعم نفسه، بس النادل بيتكلم Python. **Flask** بيعمل نفس اللي عملناه بـ Express: يستقبل طلب، يردّ بـ JSON، ويقدّم ملفات ثابتة. الفرق في الشكل بس: في Express كتبنا `app.get()`، وهنا بنكتب `@app.route()`. وفي Express ردّينا بـ `res.json()`، وهنا بنستخدم `jsonify()`. اكتب `pip install flask` واعمل `app.py` جنب مجلد `public` اللي عملناه في الدرس 3.

```python
# app.py
from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder="public")
tasks = [{"id": 1, "title": "أذاكر Python", "done": False}]

@app.route("/")
def home():
    return send_from_directory("public", "index.html")

@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(tasks)

@app.route("/api/tasks", methods=["POST"])
def add_task():
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    if not title:
        return jsonify({"error": "اكتب عنوان للمهمة"}), 400
    task = {"id": len(tasks) + 1, "title": title, "done": False}
    tasks.append(task)
    return jsonify(task), 201

if __name__ == "__main__":
    app.run(debug=True)   # للتطوير بس — مش للنشر
```

شغّله بـ `python app.py` وافتح `http://localhost:5000` (Flask بيفتح المنفذ 5000 في الافتراضي). ملف `public/app.js` هيشتغل كما هو لأنه بيسأل `/api/tasks` — ده جمال الـ API: الواجهة مش فارقة معاها إذا المطبخ Node ولا Python.

**الـ Middleware** = «حراس الباب». قبل ما الطلب يوصل للـ route، بيمرّ على حراس: واحد بيقرأ الـ JSON، واحد بيسجّل الوقت، واحد بيفحص الجلسة. في Express بنكتبه بـ `app.use`:

```js
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.path);
  next();   // لازم تنادي next() وإلا الطلب هيقف هنا
});
```

| Express | Flask | المعنى |
|---|---|---|
| `app.get("/x", fn)` | `@app.route("/x")` | مسار للقراءة. |
| `res.json(data)` | `jsonify(data)` | رد بـ JSON. |
| `req.body` | `request.get_json()` | بيانات الـ POST. |
| `app.use(...)` | `@app.before_request` | حارس قبل الطلب. |
| `localhost:3000` | `localhost:5000` | المنفذ الافتراضي. |

متى تختار Express ومتى Flask؟ السؤال مش «أنفع؟»، السؤال «إنت مرتاح مع أنه لغة؟». لو قلبك مع JavaScript اللي اتعلمته في الشهر 2، Express هياخدك دقيقتين. لو تحب Python اللي اتعلمته في الشهر 3، Flask هو بيتك. المفاهيم واحدة: مسار، طلب، رد، JSON، وملفات ثابتة. الفرق في الأسماء والشكل بس. جرّب تكتب نفس المسار بالاتنين في يومين متتاليين، وهتحس إنك بتكتب نفس الفكرة بلغتين. وحطّ في بالك إن الـ debug=True في Flask مخصص للتطوير فقط — في النشر بيسمح لأي حد يشوف تتبّع الأخطاء، وده خطر زي ما هتشوف في الشهر 8.

> 💡 **فكرة:** ما تحاولش تتعلم Express وFlask في نفس الأسبوع. اختار واحد وكمّل مشروع الشهر بيه، وبعدين جرّب التاني في يوم واحد بس عشان تفهم إن المفاهيم واحدة والـ syntax مختلف.

- [ ] جرّبت شغّلت نسخة Flask وفتحت نفس الواجهة اللي كتبتها لـ Express وشوفت المهام ظاهرة؟

---

### الدرس 5 — الـ Middleware: حراس الباب في Express

تخيل المطعم فيه ٣ حراس على الباب قبل ما الطلب يوصل للمطبخ: أول واحد بيكتب في الدفتر «وصل طلب الساعة كذا»، وتاني واحد بيفتح الورقة ويقرأ اللي فيها (JSON)، وتالت واحد بيشوف معاك التذكرة. كل واحد بيعمل حاجته وبعدين يسمّح للطلب يكمل. لو واحد منهم مسك الورقة وما سلمهاش للي بعده، الطلب هيقف بره. ده بالظبط الـ **Middleware**: دالة بتستقبل `req` و `res` و `next`، وتنادي `next()` عشان الطلب يكمل. إنت استخدمت واحدة في الدرس 2 لما كتبت `app.use(express.json())` — دلوقتي هتكتب واحدة بإيدك. هعمل معاك مثال صغير لتسجيل الطلبات، وبعدين أوريك إزاي تجمع المسارات في «غرفة» منفصلة بـ `Router`.

```js
// log.js — حارس مكتوب بإيدك
function logRequest(req, res, next) {
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  next();          // لو نسيتها، الطلب ما هيوصلش للمسار
}

module.exports = logRequest;
```

```js
// server.js
const express = require("express");
const logRequest = require("./log");

const app = express();

app.use(logRequest);              // ١: تسجيل قبل كل حاجة
app.use(express.json());          // ٢: قراءة الـ JSON
app.use("/api", tasksRouter);     // ٣: كل مسارات tasks جوه ملف تاني

// في ملف tasks.router.js
const router = express.Router();
router.get("/", (req, res) => res.json([]));
module.exports = router;
```

| الـ middleware | بيعمل إيه |
|---|---|
| `express.json()` | بيحوّل نص JSON لـ `req.body` |
| `express.static()` | بيقدّم ملفات `public/` |
| `app.use(logRequest)` | بيسجّل كل طلب |
| `app.use("/api", router)` | بيجمع مسارات تحت بادئة |
| `(err, req, res, next)` | حارس الأخطاء (الدرس 8) |

جرّب تتخيل سلسلة حراس على باب المطعم: الحارس الأول بيكتب الدفتر، والتاني بيفتح الظرف، والتالت بيشوف التذكرة، وبعدين الطلب يوصل للمطبخ. لو الحارس التاني ما سلمش الظرف، الطلب هيقف عنده. في Express الحارس بيستلم req و res و next، ولازم ينادي next عشان يكمل. كمان لاحظ إن ترتيب app.use هو ترتيب الحراس فعلًا: لو حطّيت express.json بعد المسار، req.body هيفضل undefined. جرّب تضيف حارس بيطبع الوقت قبل وبعد المسار، وهتشوف الترتيب بعينك في Terminal. دي مهارة صغيرة بس بتميّز كود منظّم عن كود مبعتر.

> 💡 **فكرة:** الترتيب مهم زي ترتيب حراس الباب. لو حطّيت `express.json()` بعد المسار اللي بيقرأ `req.body`، هتلاقي `undefined` وتظن إن السيرفر مكسر — السبب بس إن الحارس اتأخر.

- [ ] جرّبت كتبت حارس بنفسك وطبع النتيجة في Terminal، وجرّبت تشيل `next()` وشوفت الطلب بيقف؟

---

### الدرس 6 — معاملات المسارات: `params` و `query`

الزبون بيطلب «مهمة رقم ٣» أو «كل المهام اللي اكتملت». النادل محتاج يفهم رقم المهمة من الورقة. في الـ URL فيه طريقتين: الـ `params` — جزء من عنوان المسار زي `/api/tasks/3`، والـ `query` — اللي بعد علامة الاستفهام زي `/api/tasks?done=true`. الأول للـ «مين»، والتاني للـ «إيه اللي أفترضه/أفلتره». لازم تحوّل الـ ID لرقم قبل المقارنة لأن `req.params` دايمًا نص — لو قارنت `"3" === 3` هتاخد `false` وتضيع ساعة في البحث. خليني أوريك مسار متداخل كمان: `/api/users/2/tasks/5` — معناه «مهمة ٥ بتاعة مستخدم ٢»، وده بيفتح لك باب الـ access control في الشهر الجاي.

```js
app.get("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID مش صالح" });
  }
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: "مهمة مش موجودة" });
  res.json(task);
});

app.get("/api/tasks", (req, res) => {
  const done = req.query.done === "true";   // دايمًا نص، قارنه كنص
  const result = req.query.done === undefined
    ? tasks
    : tasks.filter(t => t.done === done);
  res.json(result);
});

app.get("/api/users/:userId/tasks/:taskId", (req, res) => {
  const userId = Number(req.params.userId);
  const taskId = Number(req.params.taskId);
  const task = tasks.find(t => t.id === taskId && t.userId === userId);
  if (!task) return res.status(404).json({ error: "مهمة مش موجودة للمستخدم ده" });
  res.json(task);
});
```

جرّب في المتصفح: `/api/tasks?done=false` هيرجّع المهام غير المكتملة، و `/api/tasks/abc` هيرجّع 400.

| الجزء | مثال | القيمة في `req` |
|---|---|---|
| Param | `/api/tasks/3` | `req.params.id === "3"` |
| Query | `/api/tasks?done=true` | `req.query.done === "true"` |
| بادئة المسار | `/api/users/2/...` | `req.params.userId === "2"` |
| المسار كامل | `/api/tasks/3?x=1` | `req.originalUrl` |

قبل ما تستخدم أي ID جاي من الـ URL، اسأل نفسك ثلاث أسئلة: هو موجود؟ هو رقم صحيح؟ هو بتاع مين؟ إنت أجبت على الأولين بـ Number.isInteger، والسؤال التالت بنشوفه في الشهر 8 لما نضيف المستخدمين. كمان الـ query دايمًا نص حتى لو كتبت ?done=1 — عشان كده قارناه بالكلمة true. ولو كتب المستخدم حروف غريبة في الرابط، المتصفح بيشفّرها ومفيش خطر هنا، بس لازم تتحقق منها. جرّب تفتح /api/tasks/3?done=true وتطبع req.params و req.query في السيرفر؛ هتلاقي أولهم object والتاني object، وده بيخليك تتعامل معاهم بثقة.

> 💡 **فكرة:** أي حاجة جاية من الـ URL هي «مدخلات مستخدم» كمان — زيها زي الـ form. حوّلها للنوع اللي متوقعه وتحقق منها قبل ما تستخدمها، وإلا هتقارن نصوص بأرقام وتفتكر إن البيانات ضاعت.

- [ ] جرّبت طلبت `/api/tasks?done=true` و `/api/tasks/0`، وفهمت ليه الأول فلتر والثاني 400؟

---

### الدرس 7 — تحقق من المدخلات قبل ما تدخل المطبخ

المطعم ما بيقبلش طلب مكتوب على منديل فاضي، ولا طلب فيه ٥٠٠ حرف، ولا طلب بيقول «خلّي الكمية = اثنين ونص». السبب مش إن النادل صعب — السبب إنه عارف إن اللي جوه المطبخ هيبنى على الورقة دي. في الكود، الـ validation هو «بوابة الفحص» دي بالظبط: بتفحص الشكل والطول والنوع قبل ما البيانات تلمس منطقك أو قاعدة بياناتك. إنت عملت فحص بسيط في الدرس 2 (`if (!title)`)، واليوم هننظّمه في دالة واحدة ترجّع إمّا قيمة نظيفة أو قائمة أخطاء. كده الـ route بيفضل قصير وواضح، والرسائل اللي بتوصل للمستخدم عربية ومفهومة بدل `undefined is not a function`.

```js
function validateTask(body) {
  const errors = [];
  const title = String(body?.title ?? "").trim();

  if (!title) errors.push("اكتب عنوان للمهمة");
  if (title.length > 100) errors.push("العنوان طويل جدًا (100 حرف كحد أقصى)");
  if (body?.done !== undefined && typeof body.done !== "boolean") {
    errors.push("الحالة لازم تكون true أو false");
  }

  return { errors, value: { title, done: Boolean(body?.done) } };
}

app.post("/api/tasks", (req, res) => {
  const { errors, value } = validateTask(req.body);
  if (errors.length) {
    return res.status(400).json({ errors });
  }
  const task = { id: Date.now(), ...value };
  tasks.push(task);
  res.status(201).json(task);
});
```

ولو حبيت مكتبة جاهزة، `zod` بتعمل نفس الفكرة بصيغة مختصرة:

```bash
npm install zod
```

```js
const { z } = require("zod");
const TaskSchema = z.object({
  title: z.string().trim().min(1, "اكتب عنوان").max(100),
  done: z.boolean().optional()
});

const result = TaskSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ errors: result.error.issues.map(i => i.message) });
}
// result.data نظيفة وجاهزة للاستخدام
```

| الفحص | أمثلة غلط | أمثلة صح |
|---|---|---|
| الوجود | `{}` | `{ title: "مذاكرة" }` |
| الطول | ١٠١ حرف | ١٠٠ حرف أو أقل |
| النوع | `done: "true"` | `done: true` |
| الشكل | إيميل من غير `@` | `a@b.com` |

الـ validation مش بس حماية، ده كمان تجربة مستخدم أحسن. لو المستخدم بعت title فاضي وردّيت بـ 400 ورسالة «اكتب عنوان»، هو يعرف يعمل إيه بالظبط. لو ردّيت بـ 500 أو صمتّ، هيفقد الثقة في التطبيق. وفرّق بين تحقق المتصفح وتحقق السيرفر: المتصفح بيمنع المستخدم العادي، بس المهاجم بيبعت طلب مباشر بـ curl أو Postman ويتجاوز المتصفح. عشان كده لازم التحقق يكون على السيرفر دايمًا. جرّب تبعت طلب من Console بـ body غريبة، وشوف إن الدالة رجّعت رسالة واضحة وما كسرتش السيرفر. كده أنت بتبني عادة هتستخدمها في كل مشروع بعد كده.

> 💡 **فكرة:** الـ validation مش عقاب للمستخدم، ده «رسالة واضحة في الوقت الصح». اكتب الأخطاء بلغة المستخدم (زي ما بنكتب بالعربي هنا) واربطها بالحقل اللي غلط بدل ما تقول «خطأ عام».

- [ ] جرّبت بعت POST بـ `title` فاضي وبعت `done` كنص، وشوفت رسالتين مختلفتين واضحتين؟

---

### الدرس 8 — الأخطاء والـ logging: لما المطبخ يتعثر

حتى أحسن مطعم بيحصل فيه حادثة: زبون طلب حاجة مش موجودة، أو ثلاجة انكسرت. الفرق بين مطعم محترف وغيره مش إن مفيش حوادث — الفرق إنه عنده «دفتر حوادث» و «موظف بيردّ بهدوء» بدل ما يصرخ في وجه الزبون. في Express، أي خطأ في دالة async ممكن يطيّر السيرفر لو مفيش حد مسكه. بنعمل حارس أخطاء في الآخر بـ ٤ معاملات، وبنلفّ الدوال اللي بتستخدم `await` بـ `asyncHandler`. والـ 404 بنرسله بنفس الطريقة بدل ما نسيب المتصفح يوري صفحة بيضا.

```bash
npm install morgan
```

```js
const fs = require("fs");
const morgan = require("morgan");

// حارس تسجيل الطلبات في ملف بدل Terminal فقط
const logFile = fs.createWriteStream("access.log", { flags: "a" });
app.use(morgan("combined", { stream: logFile }));

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/api/tasks/:id", asyncHandler(async (req, res) => {
  const task = await db.findById(req.params.id);   // لو رمت error، asyncHandler هيوصلها للحارس
  if (!task) return res.status(404).json({ error: "مهمة مش موجودة" });
  res.json(task);
}));

// ١: أي مسار ما لقيناه → 404
app.use((req, res) => {
  res.status(404).json({ error: "الصفحة أو المسار مش موجود" });
});

// ٢: حارس الأخطاء — لازم بعد كل المسارات
app.use((err, req, res, next) => {
  console.error(err.stack);
  const message = process.env.NODE_ENV === "production"
    ? "حصل خطأ في السيرفر، حاول تاني بعد شوية"
    : err.message;
  res.status(err.status || 500).json({ error: message });
});
```

| الكود | المعنى |
|---|---|
| 404 | الطلب مش موجود |
| 400 | المدخلات غلط |
| 401 / 403 | مش مسجّل / مسموحش |
| 500 | خلل في السيرفر |
| `asyncHandler` | بينقلخطأ للحارس بدل ما يعلّق |
| `morgan("combined")` | بيسجّل كل طلب في ملف |

> 💡 **فكرة:** في النشر ما تبعتش `err.stack` للمستخدم — ده بيقول له أسماء الملفات والمكتبات عندك. اطبعها في السجلات لك أنت، وابعت للمستخدم رسالة لطيفة فيها «حاول تاني بعد شوية».

- [ ] جرّبت فتحت مسار غلط وشوفت 404، وعملت خطأ متعمّد في دالة `await` وشوفت إن السيرفر ما انهارش؟

---

## 🎯 مشروع الشهر

**الاسم:** «مطعم المهام» — To-Do بسيرفر حقيقي.

هتعمل المجلدات زي اللي في الدرس 3، وتختار Express أو Flask. المطلوب:

1. سيرفر عنده ٥ مسارات: قراءة الكل، قراءة واحد، إضافة، تعديل، حذف.
2. واجهة في `public/` تضيف وتحذف وتعلّم المهمة كـ «تمت» بـ `fetch` — من غير `innerHTML`.
3. كل رد غلط له Status مناسب (400 / 404) ورسالة عربية واضحة.
4. ملف `README.md` فيه: إزاي تشغّل المشروع، وأسماء المسارات، وصورة بالكلام للهيكل.
5. اختبر بنفسك: افتح الصفحة → ضيف مهمة → اعمل Refresh → امسحها → جرّب ID غلط.

لو وقفت معاك حاجة في أي خطوة، قوللي رقم الدرس والرسالة اللي ظهرت لك وهفكّها لك سطر بسطر. الشهر الجاي هنخلي المطعم ده آمن 💪.
