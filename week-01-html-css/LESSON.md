# الأسبوع 1 — HTML + CSS (هيكل الصفحة وشكلها)

**الهدف في نهاية الأسبوع:** صفحة تعريفية شخصية شكلها لائق، وتشتغل على الموبايل والكمبيوتر.

---

## الدرس 1: إيه هو الويب أصلاً؟

تخيله زي مطعم:

- **المتصفح** (Chrome) = الزبون اللي بيطلب ويقرأ.
- **الخادم (Server)** = المطبخ اللي بيجهّز الصفحة.
- **HTTP / HTTPS** = النادل اللي بينقل الطلب والرد.
- **HTML** = أطباق الأكل (المحتوى).
- **CSS** = طريقة الترتيب والتزيين (الشكل).
- **JavaScript** (الأسبوع الجاي) = النادل اللي بيتفاعل معاك (الضحك على الطلب).

📝 **معلومة:** لما تفتح ملف HTML محليًا، المتصفح بيقرأه مباشرة من جهازك — مش محتاج إنترنت.

---

## الدرس 2: HTML — الهيكل الأساسي

كل صفحة HTML ليها «قالب» ثابت:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>صفحتي الأولى</title>
</head>
<body>
  <h1>أهلاً بك!</h1>
  <p>دي أول صفحة أكتبها.</p>
</body>
</html>
```

**افهم كل سطر:**

| السطر | المعنى |
|---|---|
| `<!DOCTYPE html>` | بتقول للمتصفح: دي HTML حديثة. |
| `<html lang="ar" dir="rtl">` | لغة الصفحة عربي واتجاهها من اليمين لليسار. |
| `<head>` | معلومات عن الصفحة مش بتظهر للزائر (العنوان، الخط، إلخ). |
| `<meta charset="UTF-8">` | عشان الحروف العربية تظهر صح مش علامات استفهام. |
| `<meta name="viewport">` | عشان الصفحة تتظبط على الموبايل. |
| `<title>` | العنوان اللي بيظهر في تبويب المتصفح. |
| `<body>` | كل اللي هيظهر للمستخدم جوه هنا. |

> 💡 **قاعدة ذهبية:** كل وسم (tag) له بداية ونهاية: `<p> ... </p>`. فيه وسوم «ذاتية الإغلاق» زي `<img>` و `<br>`.

---

## الدرس 3: الوسوم المهمة

```html
<h1>عنوان كبير</h1>        <!-- من h1 لـ h6 -->
<p>فقرة نص عادي.</p>
<a href="https://example.com">رابط</a>
<img src="photo.jpg" alt="وصف الصورة">
<ul>
  <li>أول عنصر</li>
  <li>تاني عنصر</li>
</ul>
<ol><li>خطوة 1</li><li>خطوة 2</li></ol>
<div>صندوق عام للتجميع</div>
<span>جزء صغير جوه سطر</span>
<hr>
<br>
```

**فرق مهم:** `div` = صندوق «كتلة» بيبدأ في سطر جديد. `span` = جزء «سطري» بيجوه السطر.

**الصور:** دايمًا اكتب `alt` — بيظهر لو الصورة ما تحملتش، وبيساعد محركات البحث وذوي الاحتياجات.

---

## الدرس 4: النماذج (Forms)

```html
<form action="#" method="post">
  <label for="name">الاسم:</label>
  <input id="name" name="name" type="text" placeholder="اكتب اسمك">

  <label for="email">الإيميل:</label>
  <input id="email" name="email" type="email">

  <label for="msg">رسالة:</label>
  <textarea id="msg" name="msg" rows="4"></textarea>

  <button type="submit">إرسال</button>
</form>
```

- `label` + `for` مرتبطين بـ `id` بتاع الـ input (بيحسن الوصولية).
- `name` هو اللي بيتبعت للخادم.
- `type="email"` بيعمل تحقق تلقائي من صيغة الإيميل.

---

## الدرس 5: CSS — منين نبدأ؟

```html
<link rel="stylesheet" href="style.css">
```

التلات طرق:

1. **خارجي (الأفضل):** ملف `style.css` منفصل — ده اللي هنستخدمه.
2. **داخلي:** `<style> ... </style>` جوه `<head>`.
3. **Inline:** `style="..."` جوه الوسم — للاختبار السريع بس.

### القاعدة الأساسية

```css
selector {
  property: value;
  property: value;
}
```

```css
h1 { color: blue; font-size: 32px; }
p  { color: #333; line-height: 1.6; }
```

**المحددات (Selectors):**

```css
p              /* كل الفقرات */
.container      /* كل عنصر له class="container" */
#header         /* العنصر له id="header" */
h1, h2          /* أكتر من عنصر */
div p           /* p جوه div */
a:hover         /* لما تمرر الماوس على الرابط */
```

---

## الدرس 6: Box Model + Flexbox + Grid

### Box Model — كل عنصر صندوق

```
margin     → مسافة خارجية
border     → حدود
padding    → مسافة داخلية بين الحد والنص
content    → المحتوى نفسه
```

```css
.card {
  width: 300px;
  padding: 20px;
  border: 1px solid #ddd;
  margin: 16px;
  box-sizing: border-box; /* العرض يشمل الـ padding والحد */
}
```

> ⚠️ بدون `box-sizing: border-box` هتتحير في الحسابات. حطّه في بداية كل ملف:
> `* { box-sizing: border-box; }`

### Flexbox — ترتيب في اتجاه واحد

```css
.nav {
  display: flex;
  justify-content: space-between; /* توزيع أفقي */
  align-items: center;            /* محاذاة رأسية */
  gap: 16px;
}
```

### Grid — شبكة من صفوف وأعمدة

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
```

**قاعدة اختيار سريعة:** صف واحد أو عمود واحد → Flex. شبكة 2D (كروت، معرض صور) → Grid.

---

## الدرس 7: Responsive (يتظبط على كل شاشة)

```css
/* القاعدة العامة */
.card { width: 100%; }

/* لو الشاشة 768px أو أكتر */
@media (min-width: 768px) {
  .card { width: 48%; }
}
```

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

الـ meta ده إلزامي عشان الـ media queries تشتغل على الموبايل.

---

## 🏗️ مشروع الأسبوع: صفحة تعريفية

الملفات:

```
my-first-site/
├── index.html
└── style.css
```

**المطلوب:**
1. Header فيه اسمك + روابط (عنّي، أعمالي، تواصل).
2. قسم «عنّي» فيه صورة + فقرة.
3. قسم «أعمالي» فيه 3 كروت (Grid).
4. فورم تواصل بسيط.
5. Footer.
6. الصفحة RTL وتشتغل على الموبايل.

**مثال هيكل جاهز تبدأ منه:**

```html
<body>
  <header class="site-header">
    <h1>اسمك هنا</h1>
    <nav><a href="#about">عنّي</a> <a href="#work">أعمالي</a></nav>
  </header>

  <main>
    <section id="about" class="about">
      <img src="me.jpg" alt="صورتي">
      <p>نبذة قصيرة عنك...</p>
    </section>

    <section id="work" class="work">
      <div class="card">مشروع 1</div>
      <div class="card">مشروع 2</div>
      <div class="card">مشروع 3</div>
    </section>

    <section id="contact">
      <!-- الفورم من الدرس 4 -->
    </section>
  </main>

  <footer>© 2026 اسمك</footer>
</body>
```

---

## ✅ اختبار نفسك

- [ ] أقدر أفرق بين HTML و CSS؟
- [ ] أقدر أعمل صفحة RTL من الصفر؟
- [ ] فاهم الفرق بين `class` و `id`؟
- [ ] استخدمت Flex و Grid في مكانهم الصح؟
- [ ] الصفحة شكلها كويس على الموبايل؟

> لو أي نقطة وقفت معاك — قوللي وأشرحها لك بمثال تاني 👍
