# الأسبوع 4 — الأمن + التصميم + المشروع الختامي

**الهدف في نهاية الأسبوع:** تراجع كل اللي عملته بعين «المستخدم» وبعين «المهاجم»، وتطلع نسخة نهائية احترافية.

---

## الجزء 1: أساسيات الشبكات (لازم تعرفها)

```
أنت (المتصفح)  →  DNS  →  الخادم (Server)  →  الرد
```

| المفهوم | الشرح البسيط |
|---|---|
| **IP** | عنوان البيت بتاع الجهاز على الشبكة. |
| **DNS** | دفتر تليفون بيترجم `google.com` لـ IP. |
| **HTTP** | النادل بيكلم بدون تشفير. |
| **HTTPS** | نفس النادل بس في «مغلّف مشفّر» (SSL/TLS). |
| **Port** | باب البيت: 80 للـ HTTP، 443 للـ HTTPS. |
| **Request / Response** | الطلب والرد. |
| **Status codes** | 200 نجاح، 404 مش موجود، 500 خطأ في الخادم. |

**شغّل ده في Console المتصفح وشوف بنفسك:**

```js
fetch("https://example.com").then(r => console.log(r.status, r.ok));
```

---

## الجزء 2: التفكير الأمني (Security Mindset)

> **القاعدة الذهبية:** «ما تثقش في أي حاجة جاية من المستخدم» — حتى لو شكلها بريء.

### أخطر 3 حاجات هتقابلها

**1. XSS — حقن سكربت في الصفحة**

```js
// ❌ خطير
element.innerHTML = userInput;

// ✅ آمن
element.textContent = userInput;
```

لو المستخدم كتب `<script>...</script>` في `innerHTML`، هيتنفّذ.

**2. SQL Injection — تلاعب بقاعدة البيانات**

```python
# ❌ خطير
cursor.execute(f"SELECT * FROM users WHERE name = '{name}'")

# ✅ آمن (Parameters)
cursor.execute("SELECT * FROM users WHERE name = %s", (name,))
```

**3. كلمات المرور**

- ❌ ما تخزّنهاش كنص عادي.
- ✅ استخدم `bcrypt` / `argon2` (تشفير + Salt).
- ✅ كلمات مرور طويلة ومختلفة لكل موقع → استخدم Password Manager.

### عادات أمنية بسيطة تبدأ بيها النهاردة

1. فعّل **2FA** (تحقق خطوتين) في كل حساب مهم.
2. حدّث أنظمة التشغيل والمتصفح والمكتبات باستمرار.
3. ما تفتحش روابط من مصادر مش معروفة.
4. استخدم HTTPS دايمًا.
5. في الكود: `textContent` بدل `innerHTML`، و Parameters بدل String concatenation.
6. ما تكتبش أسرار (API keys) داخل الكود — استخدم Environment Variables.

```bash
# مثال على متغير بيئة
$env:API_KEY = "..."      # PowerShell
export API_KEY="..."      # Linux/Mac
```

---

## الجزء 3: التصميم (UI/UX للمبتدئين)

### مبادئ بسيطة بتفرق 80% من الشكل

| المبدأ | المعنى |
|---|---|
| **التباين (Contrast)** | النص الداكن على خلفية فاتحة. حسّن القراءة. |
| **المحاذاة (Alignment)** | كل حاجة مع بعضها في خط وهمي. |
| **التكرار (Repetition)** | نفس الألوان والخطوط والهوامش في كل مكان. |
| **المسافة (Spacing)** | استخدم نظام 8px: 8، 16، 24، 32... |
| **الهرمية (Hierarchy)** | h1 أكبر من h2، والعنوان أبرز من النص. |

### ألوان جاهزة تبدأ بيها

```css
:root {
  --primary: #2563eb;     /* أزرق */
  --text: #1f2937;        /* رمادي داكن */
  --muted: #6b7280;       /* رمادي فاتح */
  --bg: #f9fafb;          /* خلفية */
  --card: #ffffff;
  --radius: 12px;
}
```

> 🔧 أداة مجانية: [Coolors.co](https://coolors.co/) لتوليد لوحة ألوان، و [Google Fonts](https://fonts.google.com/) للخطوط.
> الخط العربي المقترح: **Cairo** أو **Tajawal**.

### Figma في 10 دقائق

1. افتح [figma.com](https://www.figma.com/) واعمل حساب.
2. Files → New design file.
3. استخدم **Frame** مقاس 1440×900 (كمبيوتر) و 390×844 (موبايل).
4. ارسم مستطيلات = الصندوق اللي هيتعمل `div`.
5. جرّب الألوان والخط، وبعدين انقل اللي عجبك لـ CSS.

> 💡 مش لازم تتقن Figma في الأسبوع ده — بس افهم إن التصميم «تخطيط قبل كتابة الكود».

---

## الجزء 4: المشروع الختامي 🎉

**الاسم:** «لوحة تحكمي الشخصية» (Personal Dashboard)

دمج كل اللي اتعلمته في حاجة واحدة:

```
dashboard/
├── index.html      # الهيكل (HTML)
├── style.css       # الشكل + التصميم (CSS + مبادئ الأسبوع 4)
├── app.js          # التفاعل + الأمان (JS + textContent)
├── analyze.py      # تحليل بيانات (Python + pandas)
├── data.csv        # البيانات
└── README.md       # شرح المشروع
```

### المطلوب بالتفصيل

**1. من HTML/CSS:**
- Header + 3 كروت (إحصائيات + مهمة).
- تصميم RTL، متجاوب، باستخدام Flex/Grid والـ CSS variables.

**2. من JavaScript:**
- To-Do من الأسبوع 2 (محفوظ في localStorage).
- زر «مسح الكل» بـ `confirm()`.
- استخدام `textContent` في كل مكان (مفيش `innerHTML` مع بيانات المستخدم).

**3. من Python:**
- `analyze.py` يقرأ `data.csv` ويطبع إحصائيات.
- اربط النتيجة بالواجهة: اعمل ملف `stats.json` من Python واقرأه في JS عبر `fetch()`.

```python
# في analyze.py
import pandas as pd, json

df = pd.read_csv("data.csv")
stats = {
    "total": int(df["price"].sum()),
    "count": len(df),
    "top": df.loc[df["price"].idxmax(), "product"]
}
with open("stats.json", "w", encoding="utf-8") as f:
    json.dump(stats, f, ensure_ascii=False, indent=2)
```

```js
// في app.js
fetch("stats.json")
  .then(r => r.json())
  .then(stats => {
    document.querySelector("#total").textContent = stats.total;
    document.querySelector("#count").textContent = stats.count;
    document.querySelector("#top").textContent = stats.top;
  });
```

**4. من الأمن:**
- مفيش `innerHTML` مع input.
- مفيش أسرار مكتوبة في الكود.
- روابط خارجية بـ `rel="noopener noreferrer"` لو `target="_blank"`.

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">رابط</a>
```

**5. من التصميم:**
- لوحة ألوان موحدة.
- مسافات منتظمة (8px system).
- خط عربي واضح (Cairo/Tajawal).

---

## 📦 تسليم المشروع (اختياري بس مهم)

```bash
cd dashboard
git init
git add .
git commit -m "My foundation course final project"
```

ارفعه على GitHub وابقى معاك أول portfolio حقيقي.

---

## 🧭 بعد الكورس — إيه التالي؟

بقيت عندك «الأساس». اختار مسار وقوللي وأجهزلك المرحلة اللي بعدها:

1. **تطوير الويب** → React / Next.js + قاعدة بيانات.
2. **البيانات والـ AI** → pandas متقدم + Scikit-learn + أساسيات NN.
3. **الأمن السيبراني** → Linux + الشبكات + أدوات اختبار الاختراق الأخلاقي.
4. **التصميم** → Figma احترافي + Design Systems.

---

## ✅ اختبار نفسك

- [ ] فاهم الفرق بين HTTP و HTTPS؟
- [ ] عارف ليه `innerHTML` خطر؟
- [ ] طبّقت مبادئ التصميم الأربعة؟
- [ ] المشروع الختامي شغال من أوله لآخره؟

> وصلت للآخر 🎉 — أي حاجة وقفت معاك في أي أسبوع، رجّع هنا واسألني وأفككها لك خطوة بخطوة.
