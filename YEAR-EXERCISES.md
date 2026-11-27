# 🧠 بنك تمارين السنة كاملة — ٤٨ تمرين

> ٤ تمارين لكل شهر. الحاول الكامل تحت كل تمرين — جرّب بنفسك أولًا، وبعدين افتح الحل وقارن. كل الكلام هنا بالعامية المصرية زي دروسك.

---

## الشهر ١ — HTML: هيكل الصفحة

### تمرين ١ — صفحة عربية صحيحة

**المطلوب:** اعمل صفحة فيها `h1` و٣ فقرات، والصفحة تكون عربية واتجاهها RTL، وعنوان التبويب «صفحتي الأولى».

<details>
<summary>💡 تلميح</summary>

دوّر على `<html lang="ar" dir="rtl">` وعلى `<meta charset="UTF-8">` عشان الحروف العربية ما تطلعش علامات استفهام.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>صفحتي الأولى</title>
</head>
<body>
  <h1>أهلاً بك</h1>
  <p>دي أول صفحة أكتبها.</p>
  <p>هتعلم فيها HTML وCSS.</p>
  <p>وبعدين هضيف JavaScript.</p>
</body>
</html>
```

`lang` بيقول للمتصفح والقارئ إن اللغة عربية، و`dir="rtl"` بيرتّب الاتجاه من اليمين.

</details>

### تمرين ٢ — فورم فيه Labels

**المطلوب:** فورم فيه اسم وإيميل ورسالة وزر إرسال، وكل حقل له `label` مرتبط بـ `id` بتاعه.

<details>
<summary>💡 تلميح</summary>

الـ `for` في الـ `label` لازم يساوي الـ `id` في الـ `input` — ده اللي بيخلي الضغط على الكلمة يفتح الحقل.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<form>
  <label for="name">الاسم:</label>
  <input id="name" name="name" type="text" required>

  <label for="email">الإيميل:</label>
  <input id="email" name="email" type="email" required>

  <label for="msg">الرسالة:</label>
  <textarea id="msg" name="msg" rows="4"></textarea>

  <button type="submit">إرسال</button>
</form>
```

`name` هو اللي بيتبعت للسيرفر، و`id` هو اللي الـ `label` بيشير له.

</details>

### تمرين ٣ — قوائم وجدول

**المطلوب:** اعمل قائمة غير مرتّبة فيها ٣ مهام، وقائمة مرتّبة فيها ٣ خطوات، وجدول بـ ٣ أعمدة (المهمة / الحالة / التاريخ).

<details>
<summary>💡 تلميح</summary>

استخدم `ul` و`li` للقائمة غير المرتّبة، و`ol` للمرتّبة، و`table` مع `th` للعناوين.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<ul>
  <li>مذاكرة</li>
  <li>رياضة</li>
  <li>قراءة</li>
</ul>

<ol>
  <li>افتح الملف</li>
  <li>اكتب الكود</li>
  <li>جرّبه</li>
</ol>

<table>
  <thead>
    <tr><th>المهمة</th><th>الحالة</th><th>التاريخ</th></tr>
  </thead>
  <tbody>
    <tr><td>مذاكرة</td><td>تمت</td><td>٢٠٢٦-١١-٢٧</td></tr>
  </tbody>
</table>
```

</details>

### تمرين ٤ — روابط وصور آمنة

**المطلوب:** رابط يفتح في تبويب جديد بأمان، وصورة ليها وصف معنى.

<details>
<summary>💡 تلميح</summary>

لو استخدمت `target="_blank"`، ضيف `rel="noopener noreferrer"`. والصورة دايمًا ليها `alt`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">موقع مفيد</a>

<img src="team.jpg" alt="فريق المشروع واقف جنب لوحة المهام">
```

`noopener` بيمنع الموقع الجديد يتحكم في صفحتك، و`alt` بيظهر لو الصورة ما تحملتش.

</details>

---

## الشهر ٢ — CSS: الشكل والتخطيط

### تمرين ١ — شريط تنقل بـ Flex

**المطلوب:** شريط فيه ٣ روابط موزّعين بالتساوي في RTL.

<details>
<summary>💡 تلميح</summary>

`display: flex` على الحاوية و`gap` للمسافات، و`justify-content` للتوزيع.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<nav class="navbar">
  <a href="#">الرئيسية</a>
  <a href="#">المشاريع</a>
  <a href="#">تواصل</a>
</nav>
```

```css
.navbar {
  display: flex;
  justify-content: space-around;
  gap: 16px;
  padding: 12px;
  background: #0f766e;
}
.navbar a { color: #fff; text-decoration: none; }
```

</details>

### تمرين ٢ — شبكة كروت متجاوبة

**المطلوب:** ٣ كروت: اتنين في الصف على الكمبيوتر، وواحد في الصف على الموبايل.

<details>
<summary>💡 تلميح</summary>

ابدأ بعمود واحد، وبعدين استخدم `@media (min-width: 768px)` للشاشتين.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
.card { padding: 20px; border-radius: 12px; background: #fff; }
```

</details>

### تمرين ٣ — متغيرات وحرف أول كبير

**المطلوب:** لوّن أول حرف في كل فقرة بالأزرق، وكبّره، واستخدم CSS variable للون.

<details>
<summary>💡 تلميح</summary>

المتغيرات بتتعرّف في `:root` بتاع `:root { --x: value; }` وتُستخدم بـ `var(--x)`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
:root { --accent: #2563eb; }
p::first-letter {
  font-size: 2em;
  color: var(--accent);
  font-weight: bold;
}
```

</details>

### تمرين ٤ — وضع ليلي بسيط

**المطلوب:** خلّي الخلفية والنص يتغيروا لو المستخدم فعّل الوضع الداكن في نظامه.

<details>
<summary>💡 تلميح</summary>

استخدم `@media (prefers-color-scheme: dark)`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
:root { --bg: #f9fafb; --text: #1f2937; }
body { background: var(--bg); color: var(--text); }

@media (prefers-color-scheme: dark) {
  :root { --bg: #111827; --text: #f3f4f6; }
}
```

</details>

---

## الشهر ٣ — JavaScript: المنطق والتفاعل

### تمرين ١ — دالة isAdult

**المطلوب:** دالة `isAdult(age)` ترجع `true` لو العمر ١٨ أو أكتر.

<details>
<summary>💡 تلميح</summary>

استخدم المقارنة `>=` والـ `return`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const isAdult = (age) => age >= 18;

console.log(isAdult(17)); // false
console.log(isAdult(18)); // true
```

</details>

### تمرين ٢ — filter و map

**المطلوب:** من المصفوفة `[1,2,3,4,5,6]` رجّع الأزوجية بس مضروبة في ٢.

<details>
<summary>💡 تلميح</summary>

`filter` بيشيل، و`map` بيحوّل — رتّبهم بالترتيب ده.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const nums = [1, 2, 3, 4, 5, 6];
const result = nums.filter(n => n % 2 === 0).map(n => n * 2);
console.log(result); // [4, 8, 12]
```

</details>

### تمرين ٣ — إضافة وحذف عنصر DOM بأمان

**المطلوب:** زر يضيف `<li>` فيه نص من input، وكل `li` تحته زر «حذف». ممنوع `innerHTML` مع بيانات المستخدم.

<details>
<summary>💡 تلميح</summary>

`createElement` + `textContent` + `append` — زي ما عملنا في الشهر 7.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const input = document.querySelector("#item");
const list = document.querySelector("#list");

document.querySelector("#add").addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  const del = document.createElement("button");
  del.textContent = "حذف";
  del.addEventListener("click", () => li.remove());

  li.append(span, " ", del);
  list.append(li);
  input.value = "";
});
```

</details>

### تمرين ٤ — تحقق من الفورم

**المطلوب:** لو المستخدم ضغط إرسال وخانة الإيميل فاضية، امنع الإرسال واطهر رسالة.

<details>
<summary>💡 تلميح</summary>

`e.preventDefault()` بيوقف الإرسال الافتراضي.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const form = document.querySelector("#form");
const email = document.querySelector("#email");
const error = document.querySelector("#error");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!email.value.trim()) {
    error.textContent = "اكتب إيميل أولاً";
    email.focus();
    return;
  }
  error.textContent = "";
  form.submit();
});
```

ملاحظة: لو اعتمدت على تحقق HTML5 الافتراضي، متستعملش `form.submit()` جوّه الـ handler؛ هنا استخدمناها بعد ما تحقّقنا بإيدنا.

</details>

---

## الشهر ٤ — Python: البيانات والملفات

### تمرين ١ — عدد الحروف بدون مسافات

**المطلوب:** دالة ترجع عدد الحروف في نص بدون المسافات.

<details>
<summary>💡 تلميح</summary>

`replace(" ", "")` شيل المسافات، وبعدين `len`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
def count_chars(text):
    return len(text.replace(" ", ""))

print(count_chars("أهلا يا عالم"))  # 9
```

</details>

### تمرين ٢ — أكبر وأصغر رقم بدون min/max

**المطلوب:** من القائمة `[3, 1, 9, 2]` اطبع الأكبر والأصغر من غير `min()` و `max()`.

<details>
<summary>💡 تلميح</summary>

ابدأ بالعنصر الأول كـ أكبر وأصغر، وبعدين قارن في حلقة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
nums = [3, 1, 9, 2]
small = big = nums[0]
for n in nums:
    if n < small: small = n
    if n > big: big = n
print(small, big)  # 1 9
```

</details>

### تمرين ٣ — عدد أسطر ملف

**المطلوب:** اقرأ ملف `data.txt` واطبع عدد أسطره.

<details>
<summary>💡 تلميح</summary>

استخدم `with open(...)` عشان الملف يتقفل لوحده، و `readlines()`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
with open("data.txt", encoding="utf-8") as f:
    lines = f.readlines()
print(len(lines))
```

</details>

### تمرين ٤ — عدّ الكلمات بـ dict

**المطلوب:** من نص، اطبع كل كلمة وعدد مرات ظهورها.

<details>
<summary>💡 تلميح</summary>

قسّم النص بـ `split()`، وبعدين زوّد القيمة في القاموس.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
text = "قهوة قهوة كتب قهوة"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)  # {'قهوة': 3, 'كتب': 1}
```

</details>

---

## الشهر ٥ — HTML و CSS متقدم

### تمرين ١ — جدول بيانات وصولي

**المطلوب:** جدول فيه `caption` و`scope="col"` على العناوين.

<details>
<summary>💡 تلميح</summary>

الـ `caption` بيوصف الجدول لقارئ الشاشة، و`scope` بيقول إن الخلية عنوان عمود.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<table>
  <caption>مهام الأسبوع</caption>
  <thead>
    <tr><th scope="col">المهمة</th><th scope="col">الحالة</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">مذاكرة</th><td>تمت</td></tr>
  </tbody>
</table>
```

</details>

### تمرين ٢ — هيدر ثابت في RTL

**المطلوب:** شريط يفضل ظاهر فوق لما المستخدم ينزّل الصفحة، مع محاذاة لليمين.

<details>
<summary>💡 تلميح</summary>

`position: sticky; top: 0` والـ `z-index`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #fff;
  padding: 12px 20px;
  text-align: right;
  border-bottom: 1px solid #e5e7eb;
}
```

</details>

### تمرين ٣ — بطاقة بلا صور خارجية

**المطلوب:** بطاقة ليها خلفية تدرّج لوني ونسبة ثابتة ١٦:٩ من غير ملف صورة.

<details>
<summary>💡 تلميح</summary>

`aspect-ratio` و `linear-gradient`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
.cover {
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  background: linear-gradient(135deg, #ccfbf1, #0f766e);
}
.cover span {
  display: grid;
  place-items: center;
  height: 100%;
  color: #fff;
}
```

```html
<div class="cover"><span>مشروعي</span></div>
```

</details>

### تمرين ٤ — مسافات بنظام ٨px

**المطلوب:** حوّل مسافات عشوائية لنظام ٨، ١٦، ٢٤، ٣٢ بمتغيرات.

<details>
<summary>💡 تلميح</summary>

عرّف ٤ متغيرات في `:root` واستخدمهم في كل مكان.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
:root {
  --s1: 8px;
  --s2: 16px;
  --s3: 24px;
  --s4: 32px;
}
.card { padding: var(--s3); margin-block: var(--s2); gap: var(--s1); }
```

</details>

---

## الشهر ٦ — JavaScript و Python متقدم

### تمرين ١ — إجمالي بـ reduce

**المطلوب:** احسب إجمالي `[10, 20, 30]` بـ `reduce`.

<details>
<summary>💡 تلميح</summary>

`reduce((acc, n) => acc + n, 0)` — الصفر هو القيمة الابتدائية.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const nums = [10, 20, 30];
const total = nums.reduce((acc, n) => acc + n, 0);
console.log(total); // 60
```

</details>

### تمرين ٢ — اقرأ JSON بـ fetch

**المطلوب:** اقرأ `stats.json` واطبع قيمة `total` في الصفحة.

<details>
<summary>💡 تلميح</summary>

الـ `fetch` بيرجع Promise، استخدم `await` أو `.then`. وتأكد من `res.ok`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
async function showTotal() {
  const res = await fetch("stats.json");
  if (!res.ok) throw new Error("الملف مش موجود");
  const stats = await res.json();
  document.querySelector("#total").textContent = stats.total;
}
showTotal();
```

</details>

### تمرين ٣ — try/except في Python

**المطلوب:** اقرأ رقم من المستخدم، ولو ككتب نص، اطبع رسالة بدل ما البرنامج ينهار.

<details>
<summary>💡 تلميح</summary>

`try:` و `except ValueError:`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
try:
    age = int(input("العمر: "))
    print(f"بعد ٥ سنين: {age + 5}")
except ValueError:
    print("اكتب رقم صحيح يا فندم")
```

</details>

### تمرين ٤ — ملخص CSV بالـ csv module

**المطلوب:** اقرأ `expenses.csv` فيه أعمدة `category,amount` واطبع الإجمالي لكل فئة من غير pandas.

<details>
<summary>💡 تلميح</summary>

`csv.DictReader` بيقرأ كل صف كقاموس، وحوّل `amount` لـ `float`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
import csv
from collections import defaultdict

totals = defaultdict(float)
with open("expenses.csv", encoding="utf-8-sig", newline="") as f:
    for row in csv.DictReader(f):
        totals[row["category"]] += float(row["amount"])

for category, value in totals.items():
    print(category, round(value, 2))
```

</details>

---

## الشهر ٧ — تطبيقات الويب

### تمرين ١ — مسار Express بـ query

**المطلوب:** مسار `/api/hello?name=أحمد` يردّ بـ `{ "message": "أهلاً يا أحمد" }`. لو مفيش `name`، ردّ بـ «أهلاً يا غريب».

<details>
<summary>💡 تلميح</summary>

الـ query بيجي في `req.query` كنص، وردّ بـ `res.json`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const express = require("express");
const app = express();

app.get("/api/hello", (req, res) => {
  const name = String(req.query.name || "غريب").trim();
  res.json({ message: `أهلاً يا ${name}` });
});

app.listen(3000);
```

</details>

### تمرين ٢ — Flask API صغير

**المطلوب:** سيرفر Flask فيه GET يرجّع قائمة مهام، وPOST يضيف مهمة ويرجّع 201.

<details>
<summary>💡 تلميح</summary>

`@app.route` مع `methods`، و`jsonify` للرد، و`request.get_json()` للقراءة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
from flask import Flask, jsonify, request

app = Flask(__name__)
tasks = []

@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    return jsonify(tasks)

@app.route("/api/tasks", methods=["POST"])
def add_task():
    title = str((request.get_json(silent=True) or {}).get("title", "")).strip()
    if not title:
        return jsonify({"error": "اكتب عنوان"}), 400
    task = {"id": len(tasks) + 1, "title": title}
    tasks.append(task)
    return jsonify(task), 201

app.run(debug=True)
```

</details>

### تمرين ٣ — استخدم fetch بدل innerHTML

**المطلوب:** اقرأ المهام من `/api/tasks` واعرضها في `ul` بـ `createElement` و`textContent`.

<details>
<summary>💡 تلميح</summary>

و `replaceChildren()` بيفضّي القائمة قبل إعادة الرسم.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const ul = document.querySelector("#tasks");

async function render() {
  const tasks = await (await fetch("/api/tasks")).json();
  ul.replaceChildren();
  tasks.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.title;
    ul.append(li);
  });
}
render();
```

</details>

### تمرين ٤ — middleware وحارس أخطاء

**المطلوب:** اكتب middleware بيطبع METHOD و PATH، وحارس 404 في الآخر.

<details>
<summary>💡 تلميح</summary>

الـ middleware لازم ينادي `next()`، وحارس 404 بيجي بعد كل المسارات.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

app.get("/ok", (req, res) => res.json({ ok: true }));

app.use((req, res) => {
  res.status(404).json({ error: "المسار مش موجود" });
});
```

</details>

---

## الشهر ٨ — الأمن

### تمرين ١ — صحّح XSS

**المطلوب:** الكود ده خطير — صحّحه:

```js
box.innerHTML = comment;
```

<details>
<summary>💡 تلميح</summary>

استخدم `textContent` أو `createElement`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
box.textContent = comment;
```

أو:

```js
const p = document.createElement("p");
p.textContent = comment;
box.append(p);
```

كده السكربت هيظهر كنص مش هيتنفّذ.

</details>

### تمرين ٢ — صحّح SQLi

**المطلوب:** صحّح الاستعلام ده:

```python
cursor.execute("SELECT * FROM users WHERE email = '" + email + "'")
```

<details>
<summary>💡 تلميح</summary>

سيب `?` وابعت القيمة في tuple منفصلة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
```

القيمة مش جزء من نص الاستعلام، فمهما كتب المستخدم ما يقدرش يغيّر الأمر.

</details>

### تمرين ٣ — bcrypt وجلسة

**المطلوب:** اكتب كود يخزّن كلمة مرور مشفّرة ويحقق منها عند الدخول، ويحط `userId` في الجلسة.

<details>
<summary>💡 تلميح</summary>

`bcrypt.hash(password, 12)` للتخزين، و`bcrypt.compare(password, hash)` للمقارنة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const bcrypt = require("bcrypt");

const hash = await bcrypt.hash("كلمة-سرية", 12);   // خزّن hash بس
const ok = await bcrypt.compare("كلمة-سرية", hash); // true

if (ok) req.session.userId = user.id;
```

الـ `compare` بيرجّع `true`/`false` من غير ما يفكّ الـ hash.

</details>

### تمرين ٤ — CSRF وسر من env

**المطلوب:** امتنع الـ POST من غير `_csrf` مطابق للجلسة، وخد الـ secret من `.env`.

<details>
<summary>💡 تلميح</summary>

ولّد token بـ `crypto.randomBytes`، واحفظه في الجلسة، وقارنه في كل طلب غير GET.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
require("dotenv").config();
const crypto = require("crypto");

app.use(express.json());
app.use((req, res, next) => {
  req.session.csrf ||= crypto.randomBytes(24).toString("hex");
  if (req.method !== "GET" && req.body?._csrf !== req.session.csrf) {
    return res.status(403).json({ error: "طلب غير موثوق" });
  }
  next();
});
```

```env
SESSION_SECRET=نص-طويل-وعشوائي-جداً
```

</details>

---

## الشهر ٩ — التصميم

### تمرين ١ — توكنات ألوان ومسافات

**المطلوب:** حوّل اللون `#0f766e` والمسافة `16px` لتوكنات CSS واستخدمهم في زر.

<details>
<summary>💡 تلميح</summary>

عرّفهم في `:root` واستخدم `var(...)`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
:root {
  --primary: #0f766e;
  --space-4: 16px;
}
.btn {
  background: var(--primary);
  padding: var(--space-4);
  color: #fff;
  border: 0;
  border-radius: 12px;
}
```

</details>

### تمرين ٢ — فورم وصولي

**المطلوب:** حوّل الفورم ده لفورم وصولي: `<input id="mail" type="email">` مع رسالة خطأ.

<details>
<summary>💡 تلميح</summary>

ضيف `label` بـ `for`، و`aria-describedby`، و`role="alert"`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<label for="mail">الإيميل</label>
<input id="mail" type="email" required aria-describedby="mail-help">
<p id="mail-help">هنبعت لك رسالة تأكيد.</p>
<p id="mail-error" role="alert"></p>
```

الـ `label` بيوصف الحقل، و`role="alert"` بيخلي قارئ الشاشة يقرأ الخطأ فورًا.

</details>

### تمرين ٣ — أيقونة SVG بلون النص

**المطلوب:** أيقونة علامة زائد تتلوّن تلقائيًا مع لون الزر.

<details>
<summary>💡 تلميح</summary>

استخدم `stroke="currentColor"` و`aria-hidden="true"`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```html
<button class="btn">
  <svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2"/>
  </svg>
  إضافة
</button>
```

```css
.icon { width: 20px; height: 20px; }
.btn { display: inline-flex; align-items: center; gap: 8px; }
```

</details>

### تمرين ٤ — حركة محترمة الإعداد

**المطلوب:** زر فيه hover بحركة ١٨٠ms، وتختفي الحركة لو المستخدم فعّل تقليل الحركة.

<details>
<summary>💡 تلميح</summary>

`transition` على الزر، و`@media (prefers-reduced-motion: reduce)`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```css
.btn {
  transition: transform 180ms ease, background-color 180ms ease;
}
.btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}
```

</details>

---

## الشهر ١٠ — مشاريع عملية

### تمرين ١ — احفظ المهام في ملف

**المطلوب:** مسار POST يضيف مهمة إلى `data/tasks.json` بحيث تفضل بعد إعادة التشغيل.

<details>
<summary>💡 تلميح</summary>

اقرأ الملف، أضف العنصر، واكتبه كله بـ `writeFileSync`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const fs = require("fs");
const FILE = "data/tasks.json";

app.post("/api/tasks", (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  if (!title) return res.status(400).json({ error: "اكتب عنوان" });
  const tasks = JSON.parse(fs.readFileSync(FILE, "utf8"));
  const task = { id: Date.now(), title, done: false };
  tasks.push(task);
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2), "utf8");
  res.status(201).json(task);
});
```

</details>

### تمرين ٢ — CSV إلى stats.json

**المطلوب:** من `data.csv` فيه `category,price`، اكتب `stats.json` فيه الإجمالي وأعلى فئة.

<details>
<summary>💡 تلميح</summary>

`groupby` و`sum` في pandas، وبعدين `json.dump` مع `ensure_ascii=False`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```python
import pandas as pd, json

df = pd.read_csv("data.csv", encoding="utf-8")
by = df.groupby("category")["price"].sum().sort_values(ascending=False)
stats = {
    "total": int(df["price"].sum()),
    "top": {"name": str(by.index[0]), "value": int(by.iloc[0])}
}
with open("stats.json", "w", encoding="utf-8") as f:
    json.dump(stats, f, ensure_ascii=False, indent=2)
```

</details>

### تمرين ٣ — مقال Markdown

**المطلوب:** اقرأ ملف `posts/hello.md` فيه `title` و`date` في header، واعرضه كـ HTML.

<details>
<summary>💡 تلميح</summary>

`gray-matter` بيقرأ الـ front matter، و`marked.parse` بيحوّل النص.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const matter = require("gray-matter");
const { marked } = require("marked");
const fs = require("fs");

const raw = fs.readFileSync("posts/hello.md", "utf8");
const { data, content } = matter(raw);
app.get("/blog/hello", (req, res) => {
  res.send(`<h1>${data.title}</h1><small>${data.date}</small>${marked.parse(content)}`);
});
```

```md
---
title: أول مقال
date: 2026-11-27
---
أهلاً، دي أول مشاركة.
```

</details>

### تمرين ٤ — مصاريف و CSV

**المطلب:** احفظ مصروف في `localStorage` وصدّره كملف CSV فيه BOM عشان العربية تظهر صح في Excel.

<details>
<summary>💡 تلميح</summary>

`Blob` + `URL.createObjectURL` + `\uFEFF` في أول النص.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const items = [{ amount: 15, category: "أكل", date: "2026-11-27" }];
const lines = ["amount,category,date", ...items.map(x => `${x.amount},${x.category},${x.date}`)];
const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
const a = document.createElement("a");
a.href = URL.createObjectURL(blob);
a.download = "expenses.csv";
a.click();
```

</details>

---

## الشهر ١١ — تطبيق كامل

### تمرين ١ — SQLite CRUD

**المطلوب:** اكتب جدول `tasks` واستمارات `INSERT` و`SELECT` و`UPDATE` بـ `better-sqlite3`.

<details>
<summary>💡 تلميح</summary>

استخدم `db.exec` لإنشاء الجدول و`db.prepare` للاستعلامات.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const Database = require("better-sqlite3");
const db = new Database("data/app.db");

db.exec(`CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
)`);

const add = db.prepare("INSERT INTO tasks (title) VALUES (?)");
const list = db.prepare("SELECT id, title, done FROM tasks ORDER BY id DESC");
const toggle = db.prepare("UPDATE tasks SET done = ? WHERE id = ?");

add.run("مذاكرة");
console.log(list.all());
toggle.run(1, 1);
```

</details>

### تمرين ٢ — منع تعديل مهمة الغير

**المطلوب:** مسار PATCH لازم يعدّل بس لو `id` و `user_id` متطابقان مع الجلسة.

<details>
<summary>💡 تلميح</summary>

ضيف `AND user_id = ?` للاستعلام وافحص `result.changes`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const update = db.prepare(
  "UPDATE tasks SET done = ? WHERE id = ? AND user_id = ?"
);

app.patch("/api/tasks/:id", (req, res) => {
  const result = update.run(req.body?.done ? 1 : 0, Number(req.params.id), req.session.userId);
  if (!result.changes) return res.status(404).json({ error: "مهمة مش موجودة" });
  res.json({ ok: true });
});
```

</details>

### تمرين ٣ — اختبار API بـ supertest

**المطلوب:** اكتب اختبار يتأكد إن `/health` بيرجع 200 و `{ok:true}`.

<details>
<summary>💡 تلميح</summary>

صدّر `app` من ملف منفصل واستخدم `request(app).get(...)`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../app");

test("/health شغال", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.ok, true);
});
```

شغّله بـ `node --test`.

</details>

### تمرين ٤ — CI workflow

**المطلوب:** اكتب `.github/workflows/ci.yml` يشغّل `npm ci` و`npm test` عند كل push و pull request.

<details>
<summary>💡 تلميح</summary>

استخدم `actions/checkout@v4` و`actions/setup-node@v4`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```yaml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm test
```

</details>

---

## الشهر ١٢ — التخصص والانطلاق

### تمرين ١ — Git: فرع و Stash و Revert

**المطلوب:** اكتب الأوامر: تعمل فرع `feature/login`، تحط شغلك المؤقت في stash وترجعه، وبعدين تعكس commit بـ revert.

<details>
<summary>💡 تلميح</summary>

`switch -c`، `stash`/`stash pop`، `revert <id>`.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```bash
git switch -c feature/login
git stash
git switch main && git pull
git switch feature/login
git stash pop
git revert <commit-id>
```

`revert` بيعمل commit جديد عكسي — آمن للفريق عكس `reset`.

</details>

### تمرين ٢ — تحدي كود: عدد التكرارات

**المطلوب:** دالة ترجع قاموس فيه عدد مرات كل كلمة في مصفوفة.

<details>
<summary>💡 تلميح</summary>

استخدم `Map` أو كائن عادي، وزوّد العدّ لو الكلمة موجودة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```js
function countWords(words) {
  const counts = new Map();
  for (const w of words) {
    counts.set(w, (counts.get(w) || 0) + 1);
  }
  return Object.fromEntries(counts);
}

console.log(countWords(["قهوة", "كتب", "قهوة"])); // { قهوة: 2, كتب: 1 }
```

</details>

### تمرين ٣ — إجابة STAR لمشروع

**المطلوب:** اكتب ٤ أسطر عن «Taskly» بصيغة STAR بالعامية المصرية.

<details>
<summary>💡 تلميح</summary>

الموقف، المهمة، إيه عملت، والنتيجة — جملة لكل واحدة.

</details>

<details>
<summary>✅ الحل الكامل</summary>

```text
الموقف: كنت أضيع المهام بين ورقة وموبايل.
المهمة: أعمل مكان واحد يشوف منه أي جهاز.
العمل: بنيت API بـ Express وخزّنت في SQLite وضفت دخول بـ bcrypt ونشرت التطبيق.
النتيجة: ٥ مسارات شغالة، ومفيش حد يقدر يعدّل مهمة غيره، واختبارات بتمشي في GitHub Actions.
```

</details>

### تمرين ٤ — خطة ٦ شهور

**المطلوب:** اكتب خطة ٦ أسطر، كل سطر فيه: تعليم + مشروع + تسليم قابل للقياس.

<details>
<summary>💡 تلميح</summary>

متكتبش «هتعلم React» — اكتب «هبني لوحة مهام وأرفعها على GitHub».

</details>

<details>
<summary>✅ الحل الكامل</summary>

```md
١. Components + Props → لوحة مهام → repo على GitHub
٢. State + useEffect → ربط بالـ API → رابط منشور
٣. Routing → صفحة إحصائيات → Case Study
٤. Next.js → نسخة SSR → نشر على Render
٥. اختبارات → ٣ اختبارات آلية → Actions خضرا
٦. بورتفوليو → ٤ Case Studies → سيرة ذاتية جاهزة
```

```js
const goals = ["Components", "useEffect", "Routing", "Next.js"];
const done = [true, true, false, false];
console.log(Math.round(done.filter(Boolean).length / goals.length * 100) + "%");
// 50%
```

</details>

---

> خلصت ٤٨ تمرين 🎉 لو حاجة وقفت معاك، ابعتلي رقم التمرين والشهر وهشرحه لك سطر بسطر.
