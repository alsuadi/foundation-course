# الشهر 1 — أساسيات الويب بذكاء

> إنت في الأسبوع 1 عملت صفحة تعريفية شكلها تمام. بس خليني أقولك سرّ صغير: الصفحة اللي شكلها تمام مش بالضرورة صفحة «مفهومة». النهاردة هنرقّيها شوية بشوية عشان المتصفح، ومحرك البحث، وقارئ الشاشة، وصاحب الموبايل كلهم يفهموا قصدك من غير ما تشرح لهم. هعمل معاك خطوة خطوة، وقوللي لو حاجة غمقت.

**اللي هتبنيه في آخر الشهر:** صفحة حجز موعد، RTL، متجاوبة، سهلة الاستخدام لكل الناس.

---

### الدرس 1 — HTML اللي بيشرح نفسه (Semantic HTML)

تخيل المطبخ بتاع الأسبوع 1 كان كل حاجة فيه مخزّنة في علب كرتون مكتوب عليها بس «حاجة». مفيش حد عارف إيه جوه: الأكل؟ المنظفات؟ الفواتير؟ الـ `<div>` كان بالظبط زي العلبة دي — وعاء بينفع لأي حاجة بس مش بيقول إيه المحتوى. الـ **Semantic HTML** إنك تسمّي الرفوف: رف الاستقبال `header`، رف القائمة `nav`، رف الأكل الرئيسي `main`، رف الإضافات `aside`، ورف الحساب `footer`. أول ماسمّيتها، أي حد داخل المطبخ يعرف يروح فين.

إنت مش بتعمل حاجة للمستخدم بس — أنت بتعمل حاجة للمتصفح كمان. قارئ الشاشة هيقول للمستخدم الأعمى «انتقلنا للقائمة الرئيسية» لأنك كتبت `nav`. محرك البحث هيفهم إن العنوان ده عنوان رئيسي لأنك كتبت `article`. ده كله قبل ما نكتب أي CSS.

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>عيادة النور — حجز موعد</title>
</head>
<body>
  <header class="site-header">
    <h1>عيادة النور</h1>
    <nav aria-label="القائمة الرئيسية">
      <ul>
        <li><a href="#about">عن العيادة</a></li>
        <li><a href="#booking">احجز موعد</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article id="about">
      <h2>إحنا بنهتم بك من أول خطوة</h2>
      <p>فريق صغير، مواعيد واضحة، ومعاملة إنسانية.</p>
    </article>

    <aside class="notice">
      <h2>تنبيه</h2>
      <p>العيادة مفتوحة من الأحد للخميس.</p>
    </aside>
  </main>

  <footer>
    <p>© 2026 عيادة النور — القاهرة</p>
  </footer>
</body>
</html>
```

| الوسم | المعنى في مطبخك |
|---|---|
| `<header>` | مقدمة الصفحة / الاستقبال |
| `<nav>` | مجموعة روابط للتنقل |
| `<main>` | المحتوى الأساسي (واحد بس في الصفحة) |
| `<article>` | محتوى مستقل يقدر يتقرأ لوحده |
| `<aside>` | معلومات جانبية مكملة مش أساسية |
| `<footer>` | الخاتمة (حقوق، تواصل…) |

> 💡 **فكرة:** لو اترددت بين `<div>` ووسم دلالي، اسأل نفسك: «لو قرأت الوسم لوحده، هيفهم حد إيه جوه؟» لو الإجابة نعم، استخدم الوسم الدلالي. لو لا، خلّي `div`.

**✅little check**
- [ ] جرّبت استبدلت اثنين `div` في صفحتك القديمة بـ `main` و `article`، ولاحظت إن الشكل ما اتغيرش بس المعنى اتضح؟
- [ ] عارف تقوللي الفرق بين `section` و `article` بمثال من مطبخك؟

---

### الدرس 2 — فورم يحترم اللي بيكتب فيه

الفورم زي استمارة في مصلحة: لو الخانات مش مكتوب فوقها «الاسم» و«رقم التليفون»، هيقف الزبون يسألك: «ده عايز إيه بالظبط؟». وإنت عارف الإجابة بس مش كاتبها — فالمشكلة مش عنده، المشكلة في الاستمارة. الـ `<label>` هي العنوان اللي فوق الخانة، والـ `fieldset` هي «المجموعة» اللي بتجمع أسئلة متقاربة زي «العنوان» مع «المدينة»، والـ `required` زي ختم أحمر بيقول «لازم قبل ما تكمّل».

إنت في الأسبوع 1 كتبت `label` و `for`، لكن النهاردة هنضيف التحقق (validation) والأنواع اللي بتساعد المستخدم قبل ما يضغط إرسال. خلّي بالك: المتصفح هيمنع الإرسال لو الإيميل غلط، من غير ما تكتب JS. ده «تحقق مجاني» من المتصفح، استخدمه.

```html
<form id="booking-form" class="booking-form">
  <p>كل الحقول المكتوب عليها * لازم تتعبّى.</p>

  <label for="patient-name">الاسم *</label>
  <input id="patient-name" name="name" type="text"
         required minlength="3" autocomplete="name">

  <label for="patient-phone">رقم التليفون *</label>
  <input id="patient-phone" name="phone" type="tel"
         required pattern="[0-9+\- ]{9,15}"
         placeholder="01xxxxxxxxx" autocomplete="tel">

  <label for="patient-email">الإيميل *</label>
  <input id="patient-email" name="email" type="email"
         required autocomplete="email">

  <fieldset>
    <legend>الموعد المفضل</legend>
    <label><input type="radio" name="slot" value="morning" checked> صباحًا</label>
    <label><input type="radio" name="slot" value="evening"> مساءً</label>
  </fieldset>

  <label for="notes">ملاحظات (اختياري)</label>
  <textarea id="notes" name="notes" rows="3"></textarea>

  <button type="submit">تأكيد الحجز</button>
  <p id="form-message" role="status" aria-live="polite"></p>
</form>
```

```js
const form = document.querySelector("#booking-form");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // عشان الصفحة ما تعملش reload وتضيع البيانات
  const name = form.elements.name.value.trim();
  message.textContent = `تم تسجيل حجزك باسم ${name}، هنبعت لك تأكيد قريب.`;
  form.reset();
});
```

| الخاصية | بتعمل إيه عمليًا |
|---|---|
| `required` | ما يسمحش بالإرسال والخانة فاضية |
| `minlength` | يرفض الاسم الأقل من 3 حروف |
| `type="email"` | يرفض نص مش شكله إيميل |
| `pattern` | قاعدة مخصصة (زي ضبط رقم التليفون) |
| `autocomplete` | المتصفح يقترح البيانات اللي حفظها قبل كده |

> 💡 **فكرة:** اربط الـ `label` بالـ `input` بـ `for` و `id` بنفس الاسم. لو ضغفت على كلمة «الاسم»، الكرسر يروح للخانة — تجربة صغيرة بتفرق كبير في الموبايل.

**✅little check**
- [ ] جرّبت تكتب إيميل غلط في الفورم وشفت المتصفح بيمنع الإرسال؟
- [ ] غيّرت `type="tel"` لـ `type="text"`، وقارنت إزاي الـ pattern اختلف في السلوك؟

---

### الدرس 3 — الوصولية مش «زيادة»… ده أساس

تخيل إنك دخلت مطعم والقائمة مكتوبة بخط رفيع ولون فاتح على خلفية فاتحة، والنادل بيمشي في ظلمة، ومفيش رقم تليفون تطلب منه المساعدة. الناس اللي بتيجي للمطعم مش كلها بنفس القدرة: فيه حد بيرى بصعوبة، وحد بيستخدم الكيبورد بدل الماوس، وحد قارئ شاشة بيقرأ له الصفحة حرف بحرف. الوصولية (Accessibility) إن كل واحد يوصل لنفس المعلومة بنفس السهولة. ومع ذلك هي مش «حالة خاصة» — هي بترتّب الصفحة لكل الناس، بما فيهم إنت لما تكون ماسك موبايل في الشمس.

أبسط حاجة تبدأ بيها: النص البديل `alt` للصورة. الصورة لو ما تحملتش، الزائر يقرأ الوصف بدلها. وتاني حاجة: التنقل بالكيبورد. جرّب دلوقتي: افتح صفحتك واضغط `Tab` مرارًا. هتلاقي التركيز (focus) بيتنقل بين الروابط والخانات. لو اختفى تمامًا، معناها إنك استخدمت CSS بيشيل الـ outline — وده خطأ شائع.

```html
<!-- رابط بيظهر أول ما تضغط Tab وينقلك للمحتوى مباشرة -->
<a class="skip-link" href="#main-content">تخطّي للمحتوى الرئيسي</a>

<img src="clinic.jpg" alt="فريق العيادة يستقبل المرضى في غرفة الفحص">

<button type="button" aria-label="إغلاق النافذة" class="icon-button">×</button>

<main id="main-content" tabindex="-1">
  ...
</main>
```

```css
.skip-link {
  position: absolute;
  right: -9999px;
}
.skip-link:focus {
  right: 8px;
  top: 8px;
  background: #fff;
  padding: 8px 12px;
  z-index: 100;
}

:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}

.notice {
  color: #1f2937;   /* نص داكن */
  background: #f9fafb; /* خلفية فاتحة → تباين واضح */
}
```

| المشكلة اللي هتلاقيها | الحل السريع |
|---|---|
| صورة بدون وصف | اكتب `alt` يشرح الصورة مش «صورة 1» |
| زرار عليه علامة × بس | أضف `aria-label="إغلاق"` |
| مفيش تركيز واضح بالكيبورد | خلّي `:focus-visible` ظاهر |
| نص فاتح على خلفية فاتحة | زوّد التباين (داكن على فاتح) |

> 💡 **فكرة:** قوللي لو حبيت أختبرك: افتح صفحتك، ابعد الماوس تمامًا، وحاول توصل للفورم بالـ `Tab` والـ `Enter` بس. لو قدرت، الصفحة عندها «وصولية كويسة» فعليًا مش بس على الورق.

**✅little check**
- [ ] جرّبت التنقل بالكيبورد لحد الفورم وضغطت إرسال بـ `Enter`؟
- [ ] حطّيت `alt` لكل صورة في صفحتك، وكتبت وصف يفيد فعلاً؟

---

### الدرس 4 — متجاوب من الموبايل أولًا

تخيل بتخيط جاكيت لولد صغير وبعدين عايز تلبّسه كبار. الأسهل إنك تخيط على المقاس الصغير وتوسّعه، مش إنك تخيط مقاس كبير وتقصّه — لأن القص بيضيّع التفاصيل. الـ **Mobile-first** بالظبط كده: تكتب CSS للموبايل كقاعدة، وبعدين تضيف `@media (min-width: ...)` عشان الشاشات الأكبر. إنت عملت كده في الأسبوع 1، بس النهاردة هنظبطها بطريقة أجمل وأقل تكرارًا.

المشكلة اللي كل المبتدئين بيقعوا فيها: يكتبوا عرض ثابت `width: 320px` للكروت، فتطلع صفحتهم على الموبايل فيها سكرول أفقي. الحل إنك تستخدم وحدات مرنة زي `%` و `fr`، وتخلي الـ grid يقرر بنفسه عدد الأعمدة حسب المساحة المتاحة. دالة `minmax()` مع `repeat(auto-fit, ...)` بتيجي في سطر واحد بدل ما تكتب تلات Media Queries.

```css
/* القاعدة: موبايل أولًا */
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: "Cairo", system-ui, sans-serif;
  font-size: clamp(15px, 1rem + 0.3vw, 18px);
  line-height: 1.7;
  color: #1f2937;
  background: #f9fafb;
}

.booking-form {
  width: min(100% - 2rem, 640px);
  margin-inline: auto;
  padding: 1.5rem;
  background: #fff;
  border-radius: 12px;
}

.cards {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}

/* شاشة 768px أو أكبر: زيادة مساحة فقط */
@media (min-width: 768px) {
  .booking-form { padding: 2.5rem; }
  .cards { gap: 1.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.001ms !important; }
}
```

| الوحدة / الدالة | إزاي بتقرأها |
|---|---|
| `1fr` | «خد نصيب متساوي من المساحة الفاضية» |
| `min(100% - 2rem, 640px)` | «ما زِدش عن 640، وخلّي هامش 1rem كل ناحية» |
| `clamp(A, B, C)` | «A كحد أدنى، B هو المقاس المرن، C كحد أقصى» |
| `auto-fit` | «رتب الأعمدة على قد ما تتسع» |

> 💡 **فكرة:** افتح أدوات المطوّر (F12) واضغط أيقونة الموبايل، وجرّب مقاسات 360px و 768px و 1440px. لو ظهر سكرول أفقي، روح دور على عرض ثابت (px) وبدّله بـ `min()` أو `%`.

**✅little check**
- [ ] جرّبت صفحتك على 3 مقاسات شاشة مختلفة وما ظهرش سكرول أفقي؟
- [ ] استخدمت `auto-fit` في شبكة الكروت بدل كتابة media query لكل مقاس؟

---

### الدرس 5 — Flexbox: رتّب الأطباق في صف واحد

تخيلك بتصفّ الأطباق على رف مطبخ: كل طبق جنب التاني، ولو ضاق الرف ينزلوا في صف تاني. لو حطّيتهم عشوائيًا هيقعوا، لكن لو قلت «وزّعهم بالتساوي، وخلّي آخر طبق في الآخر» هتنتظم. الـ **Flexbox** هو بالظبط رفّ الأطباق ده: تقول للعناصر إنها تترتب في اتجاه واحد (أفقي أو رأسي)، وتقول للمتصفح إزاي يوزّع المساحة بينها.

إنت استخدمت Flex في الأسبوع 1، بس خلينا نثبّت الفكرة. فيه طرفين: **الحاوية** (الرفّ) اللي تكتب عليها `display: flex`، و**الأولاد** (الأطباق) اللي بيحصلوا على الخصائص. المحور الأساسي (main axis) هو اتجاه الصف، والمحور العرضي (cross axis) هو عمودي عليه. لما تكتب `justify-content` أنت بتحرّك على المحور الأساسي، ولما تكتب `align-items` فأنت بتحرّك على العرضي. وخلّي بالك: الصفحة RTL، فـ `row` يبدأ من اليمين تلقائيًا — ما تكتبش `row-reverse` إلا لو قصدك تعكس الترتيب فعلًا.

```html
<nav class="toolbar" aria-label="أدوات الصفحة">
  <a href="#booking">احجز</a>
  <a href="#about">عنّي</a>
  <button type="button">اتصل بنا</button>
</nav>
```

```css
.toolbar {
  display: flex;
  flex-wrap: wrap;          /* لو ضاق المكان، انزل لصف تاني */
  justify-content: space-between;
  align-items: center;
  gap: 12px;                /* مسافة بين الأولاد من غير هوامش مكررة */
  padding: 12px 16px;
  background: #fff;
}

.toolbar a { color: #2563eb; text-decoration: none; }
.toolbar button { margin-inline-start: auto; } /* يدفع الزرار لآخر الصف */
```

| الخاصية | بتعمّل إيه على الرف |
|---|---|
| `justify-content` | توزيع العناصر على المحور الأساسي |
| `align-items` | محاذاة الأولاد على المحور العرضي |
| `flex-wrap` | السماح بصفوف جديدة بدل التصغير |
| `gap` | مسافة ثابتة بين كل ولد والتاني |
| `flex: 1` | «خد المساحة الفاضية بالتساوي» |

> 💡 **فكرة:** لو لقيت نفسك بتكتب `margin-left: auto` و `margin-right: auto` كتير عشان تظبط محاذاة، جرّب `justify-content` أو `gap` بدلها. الكود هيبقى أقصر وأسهل تعديلًا.

**✅little check**
- [ ] جرّبت تكتب `flex-wrap: wrap` وضيّقت المتصفح، وشفت العناصر نزلت لصف تاني؟
- [ ] غيّرت `justify-content` من `space-between` لـ `center` وقارنت الشكل؟

---

### الدرس 6 — CSS Grid: ثلاجة مرتّبة بالرفوف

الـ Flexbox زي صفّ واحد على رفّ، لكن الـ **Grid** زي ثلاجة ليها رفوف وأعمدة: تقدر تحط حاجة في «الصف 1، العمود 2» بالظبط. لو عندك كروت، معرض صور، أو جدول مواعيد، الـ Grid هو أنسب أداة لأنه بيتحكم في بُعدين في نفس الوقت. إنت في الدرس 4 استخدمت `auto-fit`، ودلوقتي هتفهم إزاي بيشتغل ومتى تستخدمareas بدل الكروت العادية.

ابدأ بـ `display: grid` على الحاوية، وبعدين عرّف الأعمدة بـ `grid-template-columns`. الوحدة `fr` معناها «نصيب من المساحة الفاضية»، يعني `1fr 2fr` تطلع عمود تاني ضعف الأول. والصفوف تقدر تخليها تلقائية بـ `grid-auto-rows`. ولو عايز تسمّي مناطق (مثلاً header و sidebar و main)، اكتب `grid-template-areas` ووزّع عليها العناصر بـ `grid-area` — ده بيخلي الكود مقروء كأنك بتقرأ خريطة الثلاجة.

```html
<div class="dashboard-grid">
  <header class="dash-head">لوحة الحجز</header>
  <aside class="dash-side">الفئات</aside>
  <main class="dash-main">المواعيد</main>
  <footer class="dash-foot">تواصل معانا</footer>
</div>
```

```css
.dashboard-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
  grid-template-areas:
    "head"
    "side"
    "main"
    "foot";
}

@media (min-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 240px 1fr;
    grid-template-areas:
      "head  head"
      "side  main"
      "foot  foot";
  }
}

.dash-head  { grid-area: head; }
.dash-side  { grid-area: side; }
.dash-main  { grid-area: main; }
.dash-foot  { grid-area: foot; }
```

| المصطلح | المعنى البسيط |
|---|---|
| `grid-template-columns` | عدد الأعمدة وأعرضتها |
| `fr` | نصيب مرن من المساحة |
| `grid-template-areas` | خريطة مكتوبة لأماكن العناصر |
| `grid-area` | يحدد العنصر في أي منطقة |

> 💡 **فكرة:** قاعدة سريعة تفضّلك في الاختيار: لو بترتّب «صفّ أو عمود واحد» استخدم Flex. لو بترتّب «شبكة فيها صفوف وأعمدة» استخدم Grid. وتقدر تدمجهم: Grid للهيكل الكبير، وFlex لترتيب الأزرار جوه كل كرت.

**✅little check**
- [ ] رسمت على ورقة خريطة `grid-template-areas` لصفحتك قبل ما تكتبها؟
- [ ] جرّبت تبدّل `240px 1fr` بـ `1fr 1fr` وشفت إزاي الثلاجة اتغيرت؟

---

### الدرس 7 — متغيرات CSS: لوحة ألوان واحدة للصفحة كلها

تخيل عندك دفتر وصفات، وفيه «اللون الأساسي» مكتوب في أول صفحة. لو حبيت تغيّره، بتغيّره مرة واحدة في أول الصفحة، وكل الوصفات اللي تحته تتغير تلقائيًا. الـ **CSS Custom Properties** (المتغيرات) بالظبط كده: بدل ما تكتب `#2563eb` في 20 مكان، تكتبه مرة في `:root` وتستخدم `var(--color-primary)` في كل مكان. لما تقرر تغيير اللون، تعدّل سطر واحد بس.

القاعدة: المتغير يُعرَّف باسم يبدأ بـ `--`، ويُقرأ بـ `var(--الاسم، قيمة احتياطية)`. القيمة الاحتياطية بتنفع لو المتغير مش معرّف. المتغيرات بورّث (inherit)، يعني لو عرّفتها في `:root` هتوصل لكل العناصر، ولو عرّفتها جوه `.card` هتشتغل جوه الكرت بس. كمان تقدر تعمل نسخة داكنة (dark mode) بـ `@media (prefers-color-scheme: dark)` من غير ما تلمس أي عنصر.

```css
:root {
  --color-primary: #2563eb;
  --color-text: #1f2937;
  --color-bg: #f9fafb;
  --color-card: #ffffff;
  --radius: 12px;
  --space: 1rem;
}

body {
  color: var(--color-text);
  background: var(--color-bg);
}

.card {
  background: var(--color-card, white);
  border-radius: var(--radius);
  padding: calc(var(--space) * 1.5);
  border: 2px solid var(--color-primary);
}

button {
  background: var(--color-primary);
  color: white;
  border: 0;
  border-radius: var(--radius);
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-text: #f9fafb;
    --color-bg: #1f2937;
    --color-card: #374151;
  }
}
```

| المتغير | بيمثل إيه |
|---|---|
| `--color-primary` | لون الهوية (الأزرار والحدود) |
| `--color-text` | لون النص الأساسي |
| `--space` | وحدة المسافة الأساسية |
| `--radius` | شكل الحواف |

> 💡 **فكرة:** لو فتحت ملف CSS ولقيت نفس اللون متكرر أكتر من 3 مرات، حولّه لمتغير فورًا. دي «قاعدة الثلاث مرات»، وهتوفر لك وقت كبير لما تطلب تعديل شكل في آخر الشهر.

**✅little check**
- [ ] جمعت كل ألوانك في `:root` واستخدمت `var()` في 5 أماكن؟
- [ ] غيّرت قيمة `--color-primary` مرة واحدة وشفت كل الأزرار اتغيرت؟

---

### الدرس 8 — صور ووسائ متجاوبة + انتقالات بسيطة

تخيل بتحط صورة في برواز: البرواز في الموبايل صغير وفي الكمبيوتر كبير. لو بعت للناس نفس الصورة الضخمة، الموبايل هيحمّل حاجة أكبر منه بكتير، والصفحة هتبطئ. الحل إنك تجهّز «أحجام مختلفة من نفس الصورة» وتقول للمتصفح: «خد المقاس اللي يناسبك». ده الـ `srcset`، ومعه `picture` لو عايز صورة مختلفة تمامًا على الموبايل (زي شعار مكتوب بدل صورة واسعة).

ومع الصورة، `object-fit: cover` بيخلي الصورة تملأ البراويز من غير ما تتمطّط، و `aspect-ratio` بيحجز مكان لها قبل ما تحمل عشان الصفحة ما تقفزش. أما الانتقالات (`transition`) فهي «الرقة» اللي بتخلي الزرار يتغير لونه بهدوء بدل ما يفرقع. بس احذر: حركة كتير بتتعب العين، ولذلك بنحترم إعداد المستخدم اللي بيفضّل تقليل الحركة (الدرس 4).

```html
<picture>
  <source media="(max-width: 600px)" srcset="clinic-small.jpg">
  <img src="clinic-wide.jpg"
       alt="فريق العيادة يستقبل المرضى"
       width="1200" height="600"
       loading="lazy" class="hero-img">
</picture>
```

```css
.hero-img {
  width: 100%;
  height: 260px;
  object-fit: cover;
  aspect-ratio: 2 / 1;
  border-radius: var(--radius);
}

.action-button {
  background: var(--color-primary);
  color: #fff;
  border: 0;
  padding: .75rem 1.25rem;
  border-radius: var(--radius);
  transition: background-color .2s ease, transform .2s ease;
}

.action-button:hover,
.action-button:focus-visible {
  background: #1d4ed8;
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .action-button { transition: none; transform: none; }
}
```

| الخاصية | الفايدة |
|---|---|
| `srcset` | صور بأحجام مختلفة للشاشات المختلفة |
| `loading="lazy"` | حمّل الصورة لما تقرب من الشاشة |
| `object-fit` | املأ البرواز من غير تمطيط |
| `transition` | تغيير ناعم بدل قفز مفاجئ |

> 💡 **فكرة:** اكتب دايمًا `width` و `height` للصورة (أو `aspect-ratio`) عشان المتصفح يحجز مكانها قبل التحميل.ده بيمنع «قفزة الصفحة» اللي بتزعق المستخدم وهو بيقرأ.

**✅little check**
- [ ] جرّبت تفتح الصفحة على موبايل وشفت الصورة الصغيرة اتحملت؟
- [ ] حطّيت `alt` و `loading="lazy"` و `aspect-ratio` في صورة واحدة على الأقل؟

---

## 🎯 مشروع الشهر — صفحة حجز موعد واصلة

**الملفات:** `index.html` + `style.css` + `app.js` (داخل مجلد `booking-page/`).

**المطلوب:**
1. الهيكل دلالي: `header` + `nav` + `main` + `article` + `aside` + `footer`.
2. فورم فيه: اسم (مطلوب)، تليفون (مطلوب بنمط)، إيميل (مطلوب)، اختيار صباح/مساء، وملاحظات اختيارية.
3. كل خانة ليها `label` مرتبط بـ `id`، و `fieldset/legend` لمجموعة الموعد.
4. رابط «تخطّي للمحتوى» ظاهر مع `Tab`، و `alt` لكل صورة، و `aria-label` لأي زرار عليه رمز بس.
5. التصميم Mobile-first: كروت بـ `auto-fit`، خط `clamp`، وألوان بتباين واضح.
6. رسالة نجاح بعد الإرسال بـ `textContent` (زي ما اتعلمت في الأسبوع 4 — آمن).

**خطوة زيادة (اختيارية):** خلّي الزائر يختار اليوم من `<input type="date">` وامنع المواعيد اللي فاتت بـ `min` (جرّب ودلّي على النتيجة).

> لو حاجة وقفت معاك في أي خطوة — خصوصًا الـ `pattern` أو الـ focus — ابعتها لقناة الأسئلة `#اسأل-المعلم` أو قوللي هنا، وهشرحها لك بمثال تاني 👍
