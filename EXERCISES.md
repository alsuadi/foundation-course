# 🧠 بنك التمارين والاختبارات القصيرة

> الحل 📄 موجود تحت كل تمرين — حاول بنفسك أول، وبعدين قارن.

---

## الأسبوع 1 — HTML & CSS

### تمرين 1
اعمل صفحة فيها عنوان `h1` و 3 فقرات، وخلّي أول حرف من كل فقرة أكبر (CSS `::first-letter`).

<details>
<summary>الحل</summary>

```html
<p>الأولى...</p><p>التانية...</p><p>الثالثة...</p>
```
```css
p::first-letter { font-size: 2em; color: #2563eb; }
```
</details>

### تمرين 2
اعمل 3 كروت في شبكة: كرتين في الصف على الشاشات الكبيرة، وكرت واحد على الموبايل.

<details>
<summary>الحل</summary>

```css
.grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
```
</details>

### اختبار سريع
1. إيه الفرق بين `<div>` و `<span>`؟
2. ليه بنكتب `alt` في الصورة؟
3. إيه الفرق بين `margin` و `padding`؟

---

## الأسبوع 2 — JavaScript

### تمرين 1
اكتب دالة `isAdult(age)` ترجع `true` لو العمر 18 أو أكتر.

<details>
<summary>الحل</summary>

```js
const isAdult = (age) => age >= 18;
```
</details>

### تمرين 2
عندك مصفوفة أرقام، رجّع الأزوجية منها بس مضروبة في 2.

<details>
<summary>الحل</summary>

```js
const nums = [1,2,3,4,5,6];
const result = nums.filter(n => n % 2 === 0).map(n => n * 2);
// [4, 8, 12]
```
</details>

### تمرين 3
لما المستخدم يكتب في input، غيّر لون الخلفية لمدة ثانية.

<details>
<summary>الحل</summary>

```js
input.addEventListener("input", () => {
  document.body.style.background = "yellow";
  setTimeout(() => document.body.style.background = "", 1000);
});
```
</details>

### اختبار سريع
1. ليه `===` أفضل من `==`؟
2. إيه الفرق بين `push` و `unshift`؟
3. إيه بيحصل لما ننسى `e.preventDefault()` في الفورم؟

---

## الأسبوع 3 — Python

### تمرين 1
اكتب دالة ترجع عدد الحروف في نص بدون مسافات.

<details>
<summary>الحل</summary>

```python
def count_chars(text):
    return len(text.replace(" ", ""))
```
</details>

### تمرين 2
من القائمة `[3, 1, 9, 2]`، اطبع أكبر وأصغر رقم بدون `min()`/`max()`.

<details>
<summary>الحل</summary>

```python
nums = [3, 1, 9, 2]
small = big = nums[0]
for n in nums:
    if n < small: small = n
    if n > big: big = n
print(small, big)
```
</details>

### تمرين 3
اقرأ ملف واطبع عدد الأسطر فيه.

<details>
<summary>الحل</summary>

```python
with open("data.txt", encoding="utf-8") as f:
    print(len(f.readlines()))
```
</details>

### اختبار سريع
1. ليه بنكتب `:` بعد `if` في Python؟
2. إيه الفرق بين `/` و `//`؟
3. إيه الفرق بين `list` و `dict`؟

---

## الأسبوع 4 — الأمن والتصميم

### تمرين 1
صحّح الكود ده:

```js
div.innerHTML = userComment;
```

<details>
<summary>الحل</summary>

```js
div.textContent = userComment; // آمن من XSS
```
</details>

### تمرين 2
صحّح استعلام قاعدة البيانات ده:

```python
cursor.execute("SELECT * FROM users WHERE email = '" + email + "'")
```

<details>
<summary>الحل</summary>

```python
cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
```
</details>

### اختبار سريع
1. إيه الفرق بين HTTP و HTTPS؟
2. إيه معنى Status 404؟
3. اذكر 3 مبادئ تصميم اتعلمتها.

---

## 🏆 تحدٍ ختامي (اختياري)

اصنع «عداد زيارة»:
- Python يكتب عدد الزيارات في `counter.json` (يزيد في كل تشغيل).
- JS يقرأ الملف بـ `fetch` ويعرضه في الصفحة.
- تأكد إن مفيش أي `innerHTML` أو أسرار في الكود.

> لو احتجت مساعدة في أي تمرين، ابعتهالي رقم التمرين وهشرحه لك :)
