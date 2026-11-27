# الأسبوع 2 — JavaScript (المنطق والتفاعل)

**الهدف في نهاية الأسبوع:** قائمة مهام (To-Do List) تضيف وتحذف وتحفظ المهام، وتشتغل فوق صفحة الأسبوع الأول.

> 💡 **فكرة التدرّج:** HTML بيقول «إيه الموجود»، CSS بيقول «شكله إزاي»، JavaScript بيقول «إيه اللي يحصل لما المستخدم يعمل حاجة».

---

## الدرس 1: أول سطر كود JS

داخل `index.html` قبل إغلاق `</body>`:

```html
<script src="app.js"></script>
```

في `app.js`:

```js
console.log("السكربت شغال!");
```

افتح المتصفح → F12 → تبويب Console → هتلاقي الرسالة.
**الConsole أحسن صديق لك في التعلم.**

---

## الدرس 2: المتغيرات والأنواع

```js
let name = "أحمد";        // متغير يتغير
const age = 25;           // ثابت ما يتغيرش
var oldWay = "قديم";      // موجود بس استخدم let/const بداله

let isStudent = true;     // boolean
let score = 0;            // number
let nothing = null;       // null
let notDefined;           // undefined
```

| النوع | مثال |
|---|---|
| String | `"نص"` أو `'نص'` أو `` `نص ${name}` `` |
| Number | `10`, `3.14`, `-5` |
| Boolean | `true` / `false` |
| Array | `["أحمد", "محمد"]` |
| Object | `{ name: "أحمد", age: 25 }` |

**Template literal (مهم جدًا):**

```js
const msg = `أهلاً ${name}، عمرك ${age}`; // بدل + + +
```

---

## الدرس 3: العمليات والشروط

```js
let x = 10, y = 3;
x + y;   // 13
x - y;   // 7
x * y;   // 30
x / y;   // 3.333
x % y;   // 1 (باقي القسمة)
x ** y;  // 1000 (أس)

x === 10;  // true — مقارنة بالقيمة والنوع (استخدم دايمًا ===)
x == "10"; // true — خطير، بتقارن القيمة بس

x > 5 && y < 5;  // AND
x > 5 || y > 5;  // OR
!isStudent;      // NOT
```

```js
if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 60) {
  console.log("جيد");
} else {
  console.log("لازم تذاكر أكتر");
}
```

**Switch:**

```js
switch (day) {
  case "sat": console.log("السبت"); break;
  case "sun": console.log("الأحد"); break;
  default: console.log("يوم تاني");
}
```

---

## الدرس 4: الحلقات

```js
// for التقليدي
for (let i = 0; i < 5; i++) {
  console.log(i); // 0 1 2 3 4
}

// forEach على مصفوفة
const tasks = ["مذاكرة", "رياضة", "قراءة"];
tasks.forEach(function(task, index) {
  console.log(index + 1 + ": " + task);
});

// while
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}
```

> ⚠️ لو نسيت `i++` في الـ while، هتدخل حلقة لانهائية والصفحة هتعلق.

---

## الدرس 5: الدوال (Functions)

```js
function greet(name) {
  return `أهلاً ${name}`;
}

greet("أحمد"); // "أهلاً أحمد"

// Arrow function (الشكل الحديث)
const add = (a, b) => a + b;
add(2, 3); // 5

const isEven = (n) => n % 2 === 0;
```

**ليه دوال؟** عشان تكتب الكود مرة وتستخدمه 100 مرة، ولو حصل خطأ تصلحه في مكان واحد.

---

## الدرس 6: المصفوفات والكائنات

```js
const tasks = ["مذاكرة", "رياضة"];

tasks.push("قراءة");        // إضافة في الآخر
tasks.pop();                // حذف من الآخر
tasks.unshift("أول حاجة");  // إضافة في الأول
tasks.shift();              // حذف من الأول
tasks.length;               // الطول
tasks.indexOf("رياضة");     // مكان العنصر أو -1
tasks.map(t => t.toUpperCase());  // تحويل كل عنصر
tasks.filter(t => t.includes("ة")); // فلترة
```

```js
const user = {
  name: "أحمد",
  age: 25,
  skills: ["HTML", "CSS"],
  greet() {
    return `أهلاً، أنا ${this.name}`;
  }
};

user.name;        // "أحمد"
user["age"];      // 25
user.greet();     // "أهلاً، أنا أحمد"
user.city = "القاهرة"; // إضافة خاصية
```

---

## الدرس 7: DOM — التعامل مع الصفحة

DOM = تمثيل الصفحة كـ «شجرة عناصر» تقدر تقرأها وتغيّرها بالكود.

```js
// إيجاد عناصر
document.getElementById("title");
document.querySelector(".card");        // أول عنصر بـ class
document.querySelectorAll(".card");     // كل العناصر

// تغيير المحتوى
const title = document.querySelector("h1");
title.textContent = "العنوان الجديد";
title.innerHTML = "<em>نص بـ HTML</em>"; // بحذر!

// تغيير الشكل
title.style.color = "blue";
title.classList.add("active");
title.classList.remove("old");
title.classList.toggle("hidden");

// إنشاء عنصر جديد
const li = document.createElement("li");
li.textContent = "مهمة جديدة";
document.querySelector("ul").appendChild(li);
```

> ⚠️ `innerHTML` خطير لو جاك نص من المستخدم — ممكن ينفّذ كود (XSS). استخدم `textContent` للأمان.

---

## الدرس 8: الأحداث (Events)

```js
const btn = document.querySelector("#add-btn");

btn.addEventListener("click", function(event) {
  console.log("اتضغط!");
});

// حدث على input
input.addEventListener("input", (e) => {
  console.log(e.target.value);
});

// حدث على الفورم
form.addEventListener("submit", (e) => {
  e.preventDefault(); // عشان الصفحة ما تتعملش reload
  const value = input.value;
  // ...
});
```

أحداث تانية مفيدة: `mouseover`, `mouseout`, `keydown`, `change`, `focus`, `blur`.

---

## الدرس 9: localStorage — حفظ بدون خادم

```js
localStorage.setItem("tasks", JSON.stringify(tasks)); // حفظ
const saved = JSON.parse(localStorage.getItem("tasks")); // قراءة
localStorage.removeItem("tasks"); // حذف
```

> `localStorage` بيحفظ نصوص بس — عشان كده بنستخدم `JSON.stringify` و `JSON.parse`.

---

## 🏗️ مشروع الأسبوع: To-Do List

**الملفات:** `index.html` + `style.css` (من الأسبوع 1) + `app.js` (جديد).

**المطلوب:**
1..input + زرار «إضافة».
2.ظهر المهام في `<ul>`.
3. زر «حذف» لكل مهمة.
4. الضغط على المهمة يعملها `done` (خط فوقها).
5. الحفظ في `localStorage` عشان ترجع بعد إغلاق الصفحة.
6. عدّاد بيقول «عندك 3 مهام متبقية».

**الهيكل المقترح:**

```html
<section id="todo">
  <h2>مهامي</h2>
  <form id="todo-form">
    <input id="todo-input" placeholder="مهمة جديدة..." required>
    <button type="submit">إضافة</button>
  </form>
  <p id="counter">عندك 0 مهام</p>
  <ul id="todo-list"></ul>
</section>
```

**المنطق (فكر فيه قبل ما تشوف الحل):**

```
1. اقرأ المهام من localStorage (أو مصفوفة فاضية)
2. دالة render(): تمسح الـ ul وتعيد رسم كل المهام
3. لما الفورم يتعمل submit: امنع الـ reload،ضيف المهمة، احفظ، نادي render
4. لما تتضغط مهمة: بدّل حالتها، احفظ، نادي render
5. لما زرار الحذف يتضغط: شيل المهمة، احفظ، نادي render
```

> 💡 **نصيحة:** ارسم الـ `render()` أول حاجة — هي «قلب» التطبيق. كل تغيير يناديها.

---

## ✅ اختبار نفسك

- [ ] فاهم الفرق بين `let` و `const`؟
- [ ] استخدمت `===` مش `==`؟
- [ ] عارف تقرأ وتكتب عنصر في DOM؟
- [ ] فاهم ليه بنعمل `e.preventDefault()`؟
- [ ] المشروع بيحفظ بعد الـ refresh؟

> أي حاجة غمقت عليك قوللي، وهشرحها لك بمثال أبسط 👍
