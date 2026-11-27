# الأسبوع 3 — Python (البيانات والذكاء الاصطناعي)

**الهدف في نهاية الأسبوع:** سكربت بيقرأ ملف بيانات (CSV)، يحلله، ويطلع لك ملخص + رسم بياني بسيط.

> 💡 **ليه Python بعد JavaScript؟** دلوقتي إنت فاهم «الفكرة» (متغيرات، شروط، حلقات، دوال) — فالمفاهيم هتنتقل بسهولة. بس الفرق في **الشكل** والـ **قوة** في التعامل مع البيانات.

---

## الدرس 1: التثبيت وأول سكربت

بعد التثبيت، افتح Terminal/Command Prompt واكتب:

```bash
python --version
```

اعمل ملف `hello.py`:

```python
print("أهلاً يا Python!")
name = "أحمد"
print(f"أهلاً {name}، إزاي الحال؟")
```

شغّله:

```bash
python hello.py
```

> 📝 **فرق سريع عن JS:** مفيش أقواس `{}` — Python بيستخدم **المسافة (indentation)** لتحديد الكتل. استخدم 4 مسافات ثابتة (أو Tab بس كون ثابت).

---

## الدرس 2: المتغيرات والأنواع

```python
name = "أحمد"        # str
age = 25             # int
height = 1.75        # float
is_student = True    # bool  (لاحظ: TrueK بـ حرف كبير)
nothing = None       # None (زي null في JS)

type(name)   # <class 'str'>
```

```python
name = "أحمد"
age = 25
print(f"اسمي {name} وعمري {age}")   # f-string (زي template literal في JS)
print("اسمي {} وعمري {}".format(name, age))  # طريقة قديمة
```

**الإدخال من المستخدم:**

```python
name = input("اكتب اسمك: ")
age = int(input("اكتب عمرك: "))   # input بيرجع نص، لازم نحوّله
print(f"أهلاً {name}، بعد 5 سنين هتكون {age + 5}")
```

---

## الدرس 3: العمليات والشروط

```python
x, y = 10, 3
x + y    # 13
x - y    # 7
x * y    # 30
x / y    # 3.333 (قسمة عشرية)
x // y   # 3 (قسمة صحيحة)
x % y    # 1
x ** y   # 1000

x == 10       # مقارنة
x != 5        # مش يساوي
x > 5 and y < 5
x > 5 or y > 5
not is_student
```

```python
score = 75

if score >= 90:
    print("ممتاز")
elif score >= 60:
    print("جيد")
else:
    print("لازم تذاكر أكتر")
```

> ⚠️ لاحظ الـ `:` في نهاية كل سطر `if`/`elif`/`else`/`for`/`def` — ده إلزامي في Python.

---

## الدرس 4: الحلقات

```python
# for على range
for i in range(5):        # 0 1 2 3 4
    print(i)

for i in range(1, 6):     # 1 2 3 4 5
    print(i)

for i in range(0, 10, 2): # 0 2 4 6 8
    print(i)

# for على قائمة
tasks = ["مذاكرة", "رياضة", "قراءة"]
for task in tasks:
    print(task)

# مع الترقيم
for index, task in enumerate(tasks):
    print(index + 1, task)

# while
i = 0
while i < 3:
    print(i)
    i += 1
```

---

## الدرس 5: الدوال

```python
def greet(name):
    return f"أهلاً {name}"

print(greet("أحمد"))

# قيمة افتراضية
def greet(name="صديقي"):
    return f"أهلاً {name}"

# أكتر من قيمة راجعة
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([3, 1, 9, 2])
print(low, high)  # 1 9
```

**Docstring (شرح الدالة):**

```python
def add(a, b):
    """يرجع مجموع العددين"""
    return a + b

print(add.__doc__)
```

---

## الدرس 6: القوائم والقواميس والـ Sets

```python
tasks = ["مذاكرة", "رياضة"]

tasks.append("قراءة")     # إضافة
tasks.remove("رياضة")     # حذف بالقيمة
tasks.pop()               # حذف من الآخر
len(tasks)                # الطول
"مذاكرة" in tasks         # True
tasks.sort()              # ترتيب
tasks.reverse()           # عكس
tasks[0], tasks[-1]       # أول / آخر عنصر
tasks[1:3]                # شريحة (slice)
```

```python
user = {
    "name": "أحمد",
    "age": 25,
    "skills": ["HTML", "Python"]
}

user["name"]              # "أحمد"
user.get("city", "غير موجود")  # آمن
user["city"] = "القاهرة"  # إضافة
for key, value in user.items():
    print(key, value)
```

```python
unique = set([1, 2, 2, 3, 3])  # {1, 2, 3}
```

**الفرق عن JS:** القاموس عندنا `dict` = الـ object في JS. والقائمة `list` = الـ array.

---

## الدرس 7: التعامل مع الملفات

```python
# قراءة
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()
    print(content)

# كتابة
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("مرحباً بالعربية\n")
```

`with` بتقفل الملف تلقائيًا even لو حصل خطأ — دايمًا استخدمها.

**أوضاع الفتح:** `r` قراءة، `w` كتابة (بيمسح القديم)، `a` إضافة في الآخر.

---

## الدرس 8: المكتبات (pip)

```bash
pip install pandas matplotlib
```

```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("sales.csv")
print(df.head())        # أول 5 صفوف
print(df.describe())    # إحصائيات سريعة
print(df["price"].mean())

df["price"].plot(kind="bar")
plt.show()
```

> 💡 **pandas** = زي Excel داخل الكود. **matplotlib** = رسم بياني. دول بوابة دخولك لعالم البيانات والـ AI.

---

## 🏗️ مشروع الأسبوع: محلل بيانات بسيط

**الملفات:** `analyze.py` + `sales.csv`

**ملف `sales.csv` التجريبي:**

```csv
product,price,quantity
قهوة,25,3
شاي,15,5
كعك,40,2
عصير,20,4
```

**المطلوب من السكربت:**
1. يقرأ الـ CSV.
2. يحسب إجمالي المبيعات لكل منتج (`price * quantity`).
3. يطلع أعلى منتج مبيعًا.
4. يرسم Bar Chart.
5. يطبع ملخص بالأرقام.

**الهيكل المقترح:**

```python
import pandas as pd
import matplotlib.pyplot as plt

def load_data(path):
    return pd.read_csv(path)

def add_total(df):
    df["total"] = df["price"] * df["quantity"]
    return df

def show_summary(df):
    print(df)
    print("أعلى منتج:")
    print(df.loc[df["total"].idxmax()])

def plot(df):
    df.plot(x="product", y="total", kind="bar")
    plt.show()

df = add_total(load_data("sales.csv"))
show_summary(df)
plot(df)
```

**تطوير اختياري:** خلّي المستخدم يدخل اسم المنتج والكمية من `input()` ويضيفهم للـ CSV.

---

## ✅ اختبار نفسك

- [ ] فاهم ليه بنكتب `:` و مسافة 4 بعد `if`؟
- [ ] أقدر أفرق بين `list` و `dict`؟
- [ ] عارف أقرأ وأكتب ملف؟
- [ ] شغّلت المشروع وشفت الرسم البياني؟

> لو حاجة وقفت معاك (خصوصًا الـ pip أو الرسم) قوللي وأساعدك فورًا 👍
