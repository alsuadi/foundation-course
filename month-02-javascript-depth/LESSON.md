# الشهر 2 — JavaScript بعمق

> إنت في الأسبوع 2 عملت To-Do List بيضيف ويحذف ويحفظ. تمام، بس دلوقتي هنرفع المستوى شوية: هنخلي الكود يفكّر في «إزاي يوصل للعنصر»، و«إزاي يتعامل مع الضغطات»، و«إزاي ينتظر حاجة من النت من غير ما يجمّد الصفحة». هعمل كل حاجة بمثال من حياتك اليومية، وقوللي لو حاجة وقفت.

**اللي هتبنيه في آخر الشهر:** لوحة صغيرة بتجيب بيانات من النت وتعرضها، مقسّمة لملفات، وفيها حالة تحميل وحالة خطأ.

---

### الدرس 1 — الـ DOM بعمق: منين أجمع العناصر؟

تخيل الـ DOM زي **كراسة عناوين** مرتّبة شجريًا: ليها غلاف (`html`)، وجوهها صفحات (`head` و `body`)، وجوه الصفحات عناوين وأرقام (`h1`، `nav`، `li`). إنت في الأسبوع 2 كنت بتقول «هاتلي أول عنصر اسمه كذا»، ودلوقتي هنعرف نمشي في الكراسة: من الابن لأبوه، من الأخ لأخوه، ونضيف عنوان جديد من غير ما نكتبه بإيدنا.

النقطة اللي بيفضل المبتدئين يتعثّروا فيها: `querySelector` بيرجّع **عنصر واحد أو `null`**، أما `querySelectorAll` بيرجّع **قائمة** حتى لو لقى عنصر واحد. يعني لازم تلفّ على القائمة. وتاني نقطة: لما تضيف 100 عنصر للصفحة، كل إضافة بتخلي المتصفح يعيد الرسم (reflow). الحل إنك تجهّزهم كلهم في «صندوق مؤقت» (`DocumentFragment`) وتحطّه مرة واحدة — زي ما تحضّر الأطباق على الترابيزة قبل ما تنقلها للمائدة.

```js
const list = document.querySelector("#todo-list");

// البحث
const firstItem = list.querySelector("li");
const allItems = list.querySelectorAll("li");

// الحركة في الشجرة
const parent = firstItem.parentElement;          // الـ ul
const siblings = firstItem.parentElement.children; // كل الأولاد

// أقرب حاوية تناسبك (مفيد جدًا مع الأحداث)
const button = document.querySelector(".delete-btn");
const row = button.closest("li");                 // أقرب li فوق الزرار

// إنشاء دفعة واحدة
const fragment = document.createDocumentFragment();
const titles = ["مذاكرة", "رياضة", "قراءة"];

titles.forEach((title) => {
  const li = document.createElement("li");
  li.className = "task";

  const span = document.createElement("span");
  span.textContent = title;        // آمن — مش innerHTML

  const btn = document.createElement("button");
  btn.textContent = "حذف";
  btn.className = "delete-btn";

  li.append(span, btn);
  fragment.appendChild(li);
});

list.appendChild(fragment); // رسم واحد بس
```

| الدالة | بتعمل إيه |
|---|---|
| `querySelector(sel)` | أول عنصر مطابق، أو `null` |
| `querySelectorAll(sel)` | كل العناصر (NodeList) |
| `closest(sel)` | أقرب أب مطابق للسيلكتور |
| `parentElement` / `children` | الأب / الأولاد المباشرين |
| `createDocumentFragment()` | صندوق تجميع قبل الإدراج |

> 💡 **فكرة:** لو `querySelector` رجّع `null` وانت بتستخدم `.textContent`، هتقع في رسالة `Cannot read properties of null`. هنا اطبع العنصر في Console أول حاجة، وتأكد إن السكربت اتحمّل بعد العنصر (حطّ `<script defer>` أو آخر `body`).

**✅little check**
- [ ] جرّبت تضيف 5 عناصر بـ `DocumentFragment`، وقارنت السرعة بإنك تضيفهم واحد واحد؟
- [ ] استخدمت `closest()` بدل ما تكتب `parentElement.parentElement`؟

---

### الدرس 2 — الأحداث بذكاء ( bubbling وتفويض)

تخيل مطعم فيه 20 طاولة. لو حطّيت نادل خلف كل طاولة عشان يسمع الضغطة، هتتعب جدًا. البديل إنك تحط نادل واحد عند باب المطعم، ولما يسمع صوت بيلاقي زرار ضُغط، يسأل: «مين الطاولة اللي ضغطة؟» وينفّذ المطلوب. ده بالظبط **تفويض الأحداث (event delegation)**: بدل ما نضيف مستمع لكل زرار حذف، نضيف مستمع واحد للأب (`ul`) ونستدل على اللي حصل بـ `event.target`.

وليه بيشتغل؟ لأن الأحداث **بتفقّع لفوق (bubbling)**: الضغطة على زرار جوه `li` جوه `ul` بتطلع للـ `ul` وبعدين لـ `body`. إنت بتستقبلها في النص ده. وتاني حاجة مهمة: `event.preventDefault()` مع الفورم — زي ما تقول للنادل «ما ترميش الطلب وابدأ من جديد»؛ من غيرها الصفحة هتعمل reload وتضيع اللي المستخدم كتبه.

```js
const list = document.querySelector("#todo-list");
const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");

// مستمع واحد لكل الأزرار (حتى اللي هتتضاف بعدين)
list.addEventListener("click", (event) => {
  const btn = event.target.closest(".delete-btn");
  if (!btn) return; // الضغطة كانت على النص، مش على الزرار

  const li = btn.closest("li");
  li.remove();
  console.log("اتمسح:", li.dataset.id);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  // ...أضف المهمة
  input.value = "";
});

// debounce: ما تنفذش إلا بعد ما المستخدم يهدى شوية
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

input.addEventListener("input", debounce((event) => {
  console.log("بيكتب دلوقتي:", event.target.value);
}, 400));
```

| الحدث | متى بيحصل |
|---|---|
| `click` | ضغطة ماوس أو لمس |
| `input` | كل حرف بيتكتب |
| `change` | بعد ما الخانة تتغير فعليًا |
| `submit` | ضغط إرسال في فورم |
| `keydown` | ضغط مفتاح في الكيبورد |

> 💡 **فكرة:** لو عناصرك بتتضاف بعد تحميل الصفحة (زي مهام جديدة)، المستمع القديم على العنصر نفسه مش هيشتغل. بدل ما تضيف مستمع لكل عنصر، حط واحد على الأب وخلّي `closest()` يحدد لك المطلوب.

**✅little check**
- [ ] جرّبت تضيف مهمة جديدة بعد تحميل الصفحة، وضغطت «حذف»، واشتغل من غير ما تضيف مستمع جديد؟
- [ ] جرّبت تكتب في input وشفت الـ `debounce` بيأخر التنفيذ؟

---

### الدرس 3 — الانتظار بدون تجميد (Promise + async/await)

تخيلك في مطعم وطلبت طبخة محتاجة 10 دقائق. لو النادل وقف قدامك ينتظر حتى تجي، كل الطاولات التانية هتقف — ده بالظبط الكود المتزامن (synchronous) اللي بيجمّد الصفحة. البديل إن النادل ياخبلك **رقم طلب** (ده الـ Promise)، يروح يخدم حد تاني، ولما الطبخة تجي يرجّع لك الطلب. الـ Promise عنده 3 حالات: `pending` (لسه)، `fulfilled` (جاب الحاجة)، `rejected` (حصلت مشكلة).

إنت في الأسبوع 2 استخدمت `fetch(...).then(...)` — ده نفس الفكرة بس بالشكل القديم. النهاردة هنكتبها بـ `async/await`، اللي بيخلي الكود مقروء زي القصة: «استنى النتيجة، وبعدين اطبعها». ولو حصل خطأ، `try/catch` بيمسكه بدل ما الصفحة تقع. قوللي لو الـ `await` نفسه غمق — هشرحه لك بمثال التليفون اللي بتنتظر رد صاحبك عليه.

```js
// وعد بسيط: راجع قيمة بعد ثانيتين
function getOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ready = true;
      ready ? resolve("الطبخة جاهزة") : reject("المطبخ اتأخر");
    }, 2000);
  });
}

async function serveCustomer() {
  console.log("الطلب اتبعت..");
  try {
    const result = await getOrder(); // الصفحة شغالة في الوقت ده
    console.log(result);
    const upper = await Promise.resolve(result.toUpperCase());
    console.log(upper);
  } catch (error) {
    console.error("حصل خطأ:", error.message);
  } finally {
    console.log("خدمة الطلب خلصت");
  }
}

serveCustomer();
console.log("أنا لسه أقدر أعمل أي حاجة تانية");
```

| الحالة | المعنى |
|---|---|
| `pending` | الطلب لسه تحت التحضير |
| `fulfilled` | الوعد اتحقق وجاب قيمة |
| `rejected` | حصل خطأ ورجّع سببه |

> 💡 **فكرة:** `await` ما بيشتغلش إلا جوه دالة معلّم عليها `async`. لو جاك `await is not defined`، غالبًا نسيت تكتب `async` قبل اسم الدالة. وجرّب تحط `console.log` قبل وبعد `await` عشان تشوف ترتيب التنفيذ بنفسك.

**✅little check**
- [ ] جرّبت غيّرت `ready` لـ `false` وشفت الـ `catch` بيطبع رسالة الخطأ؟
- [ ] فاهم ليه آخر `console.log` بيظهر قبل «الطبخة جاهزة»؟

---

### الدرس 4 — fetch والملفات المقسّمة (Modules)

تخيل المطبخ نفسه: الوحدة بتاعة تحضير الأكل لوحدها، والوحدة بتاعة الحسابات لوحدها، والوحدة بتاعة التقديم لوحدها. لو كل واحدة عارفة مسؤوليتها بس، تقدر تبدّل الوحدة اللي عايزة من غير ما تلمس التانية. الـ **Modules** في JS بالظبط كده: ملف `api.js` مسؤول عن جلب البيانات، وملف `ui.js` مسؤول عن رسمها، و `app.js` يربطهم. كل ملف بيقول `export` للي يقدر غيره يستخدمه، والتاني بيكتب `import`.

الـ `fetch` هو النادل اللي بيروح للخادم («المطبخ الخارجي») ويجيب بيانات بصيغة JSON. لازم تتعامل مع 3 حالات: تحميل (علّم المستخدم إنها شغالة)، نجاح (ارسم البيانات)، وفشل (اطبع رسالة بدل ما الصفحة تفضل فاضية). ودايمًا افحص `response.ok`، لأن `fetch` ما بيعتبرش 404 خطأ من تلقاء نفسه.

```js
// api.js
export async function getRates() {
  const response = await fetch("https://api.exchangerate-api.com/v4/latest/EGP");
  if (!response.ok) {
    throw new Error(`الخادم رد بحالة ${response.status}`);
  }
  const data = await response.json();
  return data.rates;
}
```

```js
// ui.js
export function renderRates(rates, container) {
  container.textContent = ""; // تنظيف قبل الرسم
  const wanted = ["USD", "EUR", "SAR"];

  wanted.forEach((code) => {
    const p = document.createElement("p");
    p.textContent = `1 جنيه = ${rates[code].toFixed(3)} ${code}`;
    container.appendChild(p);
  });
}
```

```js
// app.js
import { getRates } from "./api.js";
import { renderRates } from "./ui.js";

const box = document.querySelector("#rates");

async function start() {
  box.textContent = "بنحمل الأسعار...";
  try {
    const rates = await getRates();
    renderRates(rates, box);
  } catch (error) {
    box.textContent = `ما قدرناش نجيب الأسعار: ${error.message}`;
  }
}

start();
```

```html
<script type="module" src="app.js"></script>
```

| Status | إزاي تقرأه |
|---|---|
| `200` | تمام، الرد جاي |
| `404` | العنصر/الصفحة مش موجودة |
| `500` | مشكلة في الخادم |
| `response.ok` | `true` لو الحالة من 200 لـ 299 |

> 💡 **فكرة:** لو الـ API ما اشتغلش معاك ( نت أو CORS)، اكتب ملف `rates.json` جنب المشروع واقرأه بـ `fetch("./rates.json")`. نفس الكود بالظبط — بس مصدر البيانات محلي. كده بتتدرّب على المنطق من غير ما تتوقف على نت.

**✅little check**
- [ ] قسّمت كودك لملفين واستخدمت `import` و `export` فعليًا؟
- [ ] شغّلت المشروع والنت مقطوع وشفت رسالة الخطأ ظاهرة للمستخدم؟

---

### الدرس 5 — دوال المصفوفات: map و filter و reduce

تخيلك في المطبخ قدام كيس بصل: **filter** هو الغربال اللي بيشيل البصل الفاسد بس، **map** هو السكين اللي بيقطّع كل حبة بنفس الطريقة، و **reduce** هو الميزان اللي بيجمع كل الحبات ويقول لك «الوزن الكلي كذا». إنت في الأسبوع 2 كتبت حلقة `for` تعمل كده، والدوال دي بتعمل نفس الحاجة بس في سطر واحد وبدل ما تشرح للمتصفح «امشي على كل عنصر»، بتقول له «اعمل كده لكل عنصر».

المهمة اللي هتقابلها كتير: عندك قائمة مصروفات وعايز إجمالي الفئتين «أكل» و«مواصلات». بدل 3 حلقات، تكتب `filter` ثم `reduce`. خلّي بالك إن `map` و `filter` بيرجّعوا **مصفوفة جديدة** وما بيعدّلوش الأصلية — ده مفيد لأنك ما تخسرش البيانات الأصلية. أما `reduce` فبيبدأ من قيمة ابتدائية (`0` مثلًا) وبيمرّر النتيجة لكل خطوة.

```js
const expenses = [
  { category: "أكل", amount: 25 },
  { category: "مواصلات", amount: 10 },
  { category: "أكل", amount: 40 },
  { category: "ترفيه", amount: 15 }
];

// filter: شيل الفئتين اللي عايزهم بس
const foodAndTransport = expenses.filter(
  (item) => item.category === "أكل" || item.category === "مواصلات"
);

// map: حوّل كل عنصر لرقم بس
const amounts = foodAndTransport.map((item) => item.amount);

// reduce: اجمع الأرقام
const total = amounts.reduce((sum, amount) => sum + amount, 0);

console.log(foodAndTransport); // 3 عناصر
console.log(total);            // 75

// متوسط سريع
const average = amounts.reduce((s, n) => s + n, 0) / amounts.length;
console.log(`المتوسط: ${average.toFixed(2)}`);
```

| الدالة | بتترجم إزاي |
|---|---|
| `map(fn)` | «حوّل كل عنصر لنسخة جديدة» |
| `filter(fn)` | «خلي العناصر اللي شرطها صح بس» |
| `reduce(fn, start)` | «اجمع الكل في قيمة واحدة» |
| `find(fn)` | «هات أول عنصر يناسبك» |
| `some(fn)` / `every(fn)` | «فيه واحد؟ / كلهم؟» |

> 💡 **فكرة:** لو قرأت سطر `filter` ووجدته طويل، قسّم الشرط لدالة صغيرة باسم واضح: `const isFood = (item) => item.category === "أكل";`. الكود هيبقى بيقرأ زي جملة عربية.

**✅little check**
- [ ] جرّبت تكتب نفس المثال بحلقة `for`، وقارنت النتيجة والطول؟
- [ ] غيّرت القيمة الابتدائية في `reduce` من `0` لـ `100` وفهمت إيه اللي حصل؟

---

### الدرس 6 — الكائنات والـ JSON

الكائن (object) زي **بطاقة في كراسة العناوين**: اسم، تليفون، عنوان، ولكل حاجة اسمها الخاص (`key`). الكرات اللي كتبتها في الأسبوع 2 كانت بسيطة، دلوقتي هنتعامل مع كائنات جوه كائنات — زي بطاقة فيها «عنوان» وجوهه «مدينة» و«شارع». أما **JSON** فهو «الصيغة اللي بنكتب بيها البطاقة عشان تنقلها للمورد»: نص بس، من غير دوال، ومكتوب بـ keys بين علامات تنصيص. الـ API بيرجع JSON (زي ما شفت في الدرس 4)، والـ `localStorage` بيخزّن نصوص (هنتعلمه في الدرس 8) — فالـ JSON هو اللغة المشتركة بينهم.

إنت هتستخدم 3 دوال فقط في البداية: `JSON.stringify(obj)` تحوّل الكائن لنص، `JSON.parse(text)` ترجّعه كائن، و `Object.keys(obj)` تطلع لك أسماء الخصائص. ودي حاجة مهمة: لو جاك نص JSON مكسور، `JSON.parse` هيصرخ — فلازم تحطه جوه `try/catch` (الدرس 7). كمان جرّب `?.` (optional chaining) عشان ما تقعش لو حاجة جوه الكائن مش موجودة.

```js
const customer = {
  name: "أحمد",
  phone: "01012345678",
  address: {
    city: "القاهرة",
    street: "شارع النيل"
  },
  orders: [
    { id: 1, total: 25 },
    { id: 2, total: 40 }
  ]
};

console.log(customer.address.city);              // القاهرة
console.log(customer?.address?.zipCode ?? "غير مسجل");

const text = JSON.stringify(customer);           // نص جاهز للتخزين
console.log(typeof text);                        // string

const back = JSON.parse(text);                   // رجّعناه كائن
console.log(back.orders[1].total);               // 40

// بناء كائن جديد من القديم بدل تعديله
const updated = { ...customer, name: "محمد" };
console.log(customer.name, updated.name);        // أحمد محمد
```

| الحاجة | المعنى |
|---|---|
| `obj.key` / `obj["key"]` | قراءة قيمة |
| `JSON.stringify` | كائن → نص |
| `JSON.parse` | نص → كائن |
| `...obj` | نسخ خصائص الكائن لكائن جديد |
| `?.` | «لو موجود هاته، إلا كده ما تقعش» |

> 💡 **فكرة:** لو طُلب منك «عدّل اسم العميل»، ما تكتبش `customer.name = ...` لو الكائن جاي من API. انسخه بـ `{ ...customer, name: "جديد" }` عشان البيانات الأصلية تفضل سليمة لو احتجت ترجع لها.

**✅little check**
- [ ] جرّبت تعمل `JSON.stringify` لكائن فيه مصفوفة، ورجّعته بـ `JSON.parse`؟
- [ ] استخدمت `?.` بدل ما تكتب `if (obj && obj.address && ...)`؟

---

### الدرس 7 — معالجة الأخطاء بوعي

في الدرس 3 اتعرفت على `try/catch` عشان الـ `await`. النهاردة هناخد الخطأ نفسه كـ «شيء له شكل». تخيل الإناء اللي انكسر في المطبخ: مش هترمي كل الأكل اللي في الثلاجة، هشيل الإناء، أقرأ إيه اللي حصل، وأقرر أستبدله ولا أستدعِي حد. كده بالظبط الـ **Error object**: ليها `name` (نوع المشكلة)، `message` (الرسالة)، و `stack` (مكان الخطأ في الكود). لما بتطبع `console.error(error)` في الـ DevTools، دي بالظبط الورقة اللي بتقول لك «الإناء انكسر هنا».

الخطأ مش دايمًا من النت. أحيانًا إنت اللي بتقرر ترمي خطأ (`throw`) عشان المستخدم أدخل قيمة غلط. اكتب `throw new Error("...")`، وخلّي الرسالة بالعربي ومفهومة. وتاني حاجة `finally`: بتتنفذ سواء حصل خطأ أو لا — زي ما بتنظّف الطاولة في آخر الوردية. وخلّي بالك: `catch` اللي يطبع «حصل خطأ» بس من غير تفاصيل بيضيّع الوقت، فافحص `error.message` واعرض رسالة مناسبة للمستخدم.

```js
function withdraw(balance, amount) {
  if (amount <= 0) {
    throw new Error("المبلغ لازم يكون أكبر من صفر");
  }
  if (amount > balance) {
    throw new Error("الرصيد غير كافي");
  }
  return balance - amount;
}

function showResult(balance, amount) {
  try {
    const remaining = withdraw(balance, amount);
    console.log(`الرصيد بعد السحب: ${remaining}`);
  } catch (error) {
    console.error(`${error.name}: ${error.message}`);
    document.querySelector("#msg").textContent = error.message;
  } finally {
    console.log("تمت محاولة السحب");
  }
}

showResult(100, 150); // الرصيد غير كافي
showResult(100, -5);  // المبلغ لازم يكون أكبر من صفر
showResult(100, 30);  // تمام
```

| الجزء | بيفعل إيه |
|---|---|
| `throw new Error()` | يوقف التنفيذ ويمرّر المشكلة |
| `catch (error)` | يستلم المشكلة ويتعامل معاها |
| `error.message` | الرسالة اللي تعرضها للمستخدم |
| `finally` | بيتنفذ في كل الأحوال |

> 💡 **فكرة:** اكتب رسالة الخطأ زي ما هتقولها لصاحبك على التليفون: «الرصيد غير كافي» أفضل بكتير من «Error: invalid input». المستخدم مش محتاج يعرف اسم الدالة، محتاج يعرف إيه يعمل بعدين.

**✅little check**
- [ ] جرّبت تمرّر قيمة سالبة للدالة وشفت الرسالة ظهرت في الصفحة؟
- [ ] حطّيت `console.error(error)` قدام `console.log` في الـ catch وقارنت الشكل؟

---

### الدرس 8 — التخزين المحلي localStorage مع نموذج

تخيل الثلاجة: بتقفل المطعم وتفتحه تاني تلاقي الأكل لسه موجود. الـ `localStorage` هو ثلاجة المتصفح — بيحفظ بياناتك بعد ما تغلق الصفحة وتفتحها تاني. بس له قاعدة مهمة: **بيخزّن نصوص فقط**. يعني لو معاك مصفوفة كائنات (زي مهامك)، لازم تحطها في «كيس» (`JSON.stringify`) قبل ما تدخلها الثلاجة، وتطلعها من الكيس (`JSON.parse`) لما تخرجها.

ودلوقتي هنضيف فكرة «النموذج» (model): بدل ما كل دالة تقرأ وتكتب في `localStorage` لوحدها، نخلي عندنا **مصفوفة واحدة هي مصدر الحقيقة**، وكل تغيير يمرّ على دالتين: `save()` و `load()`. الدالة `render()` ترسم من المصفوفة بس. كده لو حصل خطأ في الحفظ، المشكلة في مكان واحد مش في 5 أماكن — وده اللي بيخلّي التطبيق سهل التطوير.

```js
const STORAGE_KEY = "todo.tasks.v1";
let tasks = load(); // النموذج: مصدر الحقيقة الوحيد

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("البيانات المحفوظة تالفة:", error);
    return []; // نبدأ نظيف بدل ما التطبيق يقع
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(title) {
  tasks.push({ id: Date.now(), title, done: false });
  save();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  save();
  render();
}

function render() {
  const ul = document.querySelector("#todo-list");
  ul.textContent = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.done ? `✓ ${task.title}` : task.title;
    ul.appendChild(li);
  });
}

render();
```

| الدالة | بتعمل إيه |
|---|---|
| `setItem(key, value)` | يحفظ نص تحت اسم |
| `getItem(key)` | يقرأ النص أو يرجّع `null` |
| `removeItem(key)` | يمسح الحاجة |
| `JSON.stringify/parse` | يحوّل الكائن لنص والعكس |

> 💡 **فكرة:** خلّي اسم المفتاح فيه رقم الإصدار (`todo.tasks.v1`). لو غيّرت شكل البيانات بعدين، هتستخدم `v2` وتبقى القديمة محفوظة بدل ما التطبيق يقرأ شكل قديم ويقع.

**✅little check**
- [ ] أضفت مهمة، عملت refresh، ولقيتها لسه موجودة؟
- [ ] جرّبت تكتب نص تالف في `localStorage` من Console وشفت التطبيق بيبدأ من غير ما يقع؟

---

## 🎯 مشروع الشهر — لوحة أسعار العملات

**الملفات:** `index.html` + `style.css` + `api.js` + `ui.js` + `app.js`.

**المطلوب:**
1. `api.js` فيه دالة `getRates()` ترجع الأسعار من API أو من `rates.json` محلي.
2. `ui.js` فيه دالة `renderRates(rates, container)` ترسم 3 عملات بس بـ `createElement` و `textContent`.
3. `app.js` يربطهم، ويعرض «بنحمل…» قبل النتيجة ورسالة واضحة لو حصل خطأ.
4. زرار «تحديث» ينادي `start()` تاني (تقدر تعيد استخدام الدالة اللي كتبتها).
5. الفورم أو أي مدخل فيه `debounce` لو حبيت فلترة العملة بالاسم.

**خطوة زيادة:** احفظ آخر نتيجة في `localStorage` (زي الأسبوع 2)، واعرضها لو النت ما اشتغلش — ده اسمه Fallback، وبيخلّي التطبيق لائق في أي ظرف.

> لو الـ `import` أو الـ `fetch` وقفوا معاك، ابعت رسالة لقناة الأسئلة `#اسأل-المعلم` مع الكود ورسالة الـ Console، وأفكّكها لك سطر بسطر 👍
