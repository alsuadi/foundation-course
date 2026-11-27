# الشهر 4 — Python أعمق

> إنت في الأسبوع 3 كتبت سكربت بيقرأ CSV ويحسب إحصائيات. تمام، بس لو سألك حد: «إزاي أضيف ميزة من غير ما أكسر اللي شغال؟» محتاج تسمع إجابة واضحة. الشهر ده بننظّم شغلك: بيئة مستقلة، دوال وأخطاء مفهومة، كائنات، ملفات، واختبارات صغيرة تحميك. هعمل معاك خطوة خطوة، وقوللي لو حاجة غمقت.

**اللي هتبنيه في آخر الشهر:** دفتر مصروفات يعمل من Terminal، يحفظ في `expenses.csv`، وله اختبارات.

---

### الدرس 1 — البيئة المعزولة والـ Modules

تخيلك بتطبخ في مطعمين في نفس الوقت، وكل واحد بيستخدم ملح مختلف. لو حطّيتهم على نفس الرفّ، هتتخبط. الـ **virtual environment** (البيئة الافتراضية) هي «درج ملح مستقل» لكل مشروع: تثبّت فيه الحزم اللي المشروع محتاجها، من غير ما تبوّظ المشاريع التانية. إنت في الأسبوع 3 ثبّتت `pandas` عالمستوى — من النهاردة هنعملها درج خاص بكل مشروع.

بعد ما تعمل المجلد، افتح Terminal جوه واكتب `python -m venv .venv`. ده بيعمل مجلد `.venv` فيه نسخة Python وحزمه الخاصة. فعّله بـ `.venv\Scripts\activate` على Windows (أو `source .venv/bin/activate` على Linux/Mac). هتلاقي اسمه ظهر في بداية السطر — دي علامة إنك داخل الدرج الصح. والـ **Module** ببساطة ملف `.py` تقدر تستورد دواله بـ `import`. تخيله «كتاب وصفات»: تكتب فيه method مرة وتستدعيها من كتاب تاني.

```bash
python -m venv .venv
.venv\Scripts\activate        # Windows
source .venv/bin/activate     # Linux / Mac
python -m pip install requests
python -m pip freeze > requirements.txt
```

```python
# utils.py — كتاب الوصفات
def clean(text):
    """يشيل المسافات الزايدة ويحوّل الحروف لصغيرة"""
    return " ".join(text.split()).strip()


# main.py — الكتاب اللي بيستخدمه
from utils import clean

name = clean("   أحمـد   ")
print(name)
```

| الأمر | المعنى |
|---|---|
| `python -m venv .venv` | اعمل درج حزم مستقل |
| `activate` | ادخل الدرج ده |
| `pip install` | ثبّت حزمة جوه الدرج |
| `pip freeze` | اكتب كل الحزم في ملف |
| `import utils` | استخدم دوال ملف تاني |

> 💡 **فكرة:** لو جاك `ModuleNotFoundError`، اسأل نفسك سؤالين: هل البيئة مفعّلة؟ وهل الملف جنب السكربت؟ غالبًا الإجابة «لا» لواحد منهما. وجرّب `python -m pip list` تشوف إيه المثبّت فعلًا.

**✅little check**
- [ ] فعّلت `.venv` وشفت اسمه في الـ Terminal، وثبّت حزمة جوه؟
- [ ] عملت ملف `utils.py` واستخدمت دالة منه في ملف تاني؟

---

### الدرس 2 — الأخطاء بذكاء

تخيلك في المطبخ واقفت الكهربا. مش هتقف مذهول، هتقول «طبخة إيه اللي كانت على النار؟ خلّيها جانب، وقول للزبون إننا بنصلّح». الـ **Exception** في Python بالظبط كده: حاجة مش متوقعة بتحصل، لكن تقدر تمسكها وتكمّل بدل ما البرنامج يقع. إنت شفت `try/except` في JS الشهر الماضي؛ هنا نفس الفكرة بس بـ `except` و `finally`.

القاعدة: حطّ جوه `try` بس الكود اللي متوقع يغلط (زي تحويل نص لرقم)، وما تكتبش `except: pass` — ده بيخبي المشكلة بدل ما يحلّها. اكتب `except ValueError as e:` واطبع رسالة واضحة. و `finally` بيتنفذ في كل الأحوال، زي ما بتنظّف الطاولة بعد الوجبة سواء نجحت أو لا. كمان تقدر تكتب `raise ValueError("...")` عشان توقف بنفسك لما البيانات غلط.

```python
def read_age(text):
    try:
        age = int(text)
        if age < 0:
            raise ValueError("العمر ما يكونش سالب")
        return age
    except ValueError as error:
        print(f"مدخل غلط: {error}")
        return None
    finally:
        print("تمت محاولة قراءة العمر")

for value in ["25", "abc", "-3"]:
    result = read_age(value)
    print("النتيجة:", result)
```

| الكلمة | المعنى |
|---|---|
| `try` | الكود اللي ممكن يغلط |
| `except` | إيه اللي نعمله لو حصل خطأ |
| `finally` | بيتنفذ دايمًا |
| `raise` | إنك توقف وتعلن خطأ بنفسك |

> 💡 **فكرة:** رسالة الخطأ للمستخدم تختلف عن رسالة المطوّر. للمستخدم اكتب «اكتب رقم صحيح من فضلك»، ولنفسك في الـ log اكتب `ValueError: invalid literal for int()`. الاتنين مهمين.

**✅little check**
- [ ] جرّبت تدخل `"abc"` وشفت البرنامج ما وقعش وطبع رسالة؟
- [ ] حطّيت `finally` وشفت بيطبع حتى لما الخطأ يحصل؟

---

### الدرس 3 — الكائنات (OOP): قالب الوصفة والنسخة

تخيل عندك **قالب كعك** (الكلاس `class`)، وبتصبّ منه 10 كعكات (الـ objects). القالب بيقول «لك كعكة اسمها، سعرها، وحالة إنها اتباعت أو لا»، وكل كعكة ليها قيم خاصة بيها. الـ `self` هو «الكعكة اللي بتتكلم دلوقتي» — بيخلي الدالة تعرف إنها بتعدّل نسختها هي مش نسخة غيرها. لو سألت ليه محتاجين كائنات أصلاً: لأنك بدل ما تخزّن 3 قوائم منفصلة (أسماء، أسعار، حالات)، بتحط كل حاجة في مكان واحد وترتّبها.

دالة `__init__` هي «أول مرة الكعكة تطلع من القالب» — بتاخد القيم الابتدائية. والدوال جوه الكلاس (methods) بتشتغل على `self`. جرّب تضيفmethod `mark_done()` وتطبع الكائن بـ `__str__` عشان تظهر بشكل مقروء في الـ `print`. وخلّي بالك: الكلاس نفسه ما بيخزّنش بيانات، النسخة بس اللي بتخزّن.

```python
class Expense:
    def __init__(self, title, amount, category="أخرى"):
        self.title = title
        self.amount = amount
        self.category = category
        self.paid = False

    def mark_paid(self):
        self.paid = True

    def __str__(self):
        state = "مدفوعة" if self.paid else "متبقية"
        return f"{self.title}: {self.amount} جنيه ({self.category}) — {state}"


coffee = Expense("قهوة", 25, "أكل")
bus = Expense("أتوبيس", 10, "مواصلات")

coffee.mark_paid()
print(coffee)
print(bus)
print(type(coffee).__name__)
```

| المصطلح | المعنى في المطبخ |
|---|---|
| `class` | قالب الكعك |
| `object` | الكعكة اللي طلعت من القالب |
| `self` | الكعكة نفسها |
| `__init__` | تجهيز النسخة أول مرة |
| method | حاجة الكعكة تعرف تعملها |

> 💡 **فكرة:** لو لقيت نفسك بتمرّر نفس المتغيرات لكل دالة (مثل title و amount و category)، ده إشارة إنك محتاج كلاس. الكلاس بيجمعهم في «بطاقة واحدة» بدل 3 أوراق منفصلة.

**✅little check**
- [ ] عملت كلاس `Task` بنفس الفكرة وطبع منه كائنين؟
- [ ] فاهم إيه اللي هيحصل لو نسيت تكتب `self.` قبل خاصية؟

---

### الدرس 4 — الملفات باحتراف (pathlib و JSON)

الملفات في البرنامج زي الثلاجة: لازم تعرف تفتحها وتقفلها صح، وإلا الهوا يدخل والاكل يفسد. في Python بنستخدم `with open(...)` عشان الملف يتقفل تلقائيًا حتى لو حصل خطأ (زي ما اتعلمت في الأسبوع 3). النهاردة بنضيف `pathlib` — بدل ما تكتب `"D:\\...\\data.csv"` وتتخبط في السلاشات، تكتب `Path("data") / "expenses.csv"` والـ Path يظبطها حسب النظام.

وكمان بنتعامل مع **JSON**: تخيله «كيس ورقي بنحط فيه البيانات عشان ننقلها». بنكتب `json.dump(data, file, ensure_ascii=False, indent=2)` عشان الحروف العربية تظهر صح مش `\u0627`. وللقراءة `json.load(file)`. لازم تفتح بـ `encoding="utf-8"` دايمًا على Windows، وإلا هتلاقي حروف مربّعة.

```python
from pathlib import Path
import json

BASE = Path(__file__).parent
DATA_FILE = BASE / "expenses.json"

expenses = [
    {"title": "قهوة", "amount": 25, "category": "أكل"},
    {"title": "أتوبيس", "amount": 10, "category": "مواصلات"}
]

with DATA_FILE.open("w", encoding="utf-8") as file:
    json.dump(expenses, file, ensure_ascii=False, indent=2)

with DATA_FILE.open("r", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded[0]["title"])
print(DATA_FILE.exists())
```

| الأوضاع | المعنى |
|---|---|
| `"w"` | كتابة (يمسح القديم) |
| `"a"` | إضافة في الآخر |
| `"r"` | قراءة |
| `ensure_ascii=False` | احتفظ بالحروف العربية |
| `Path / "name"` | اربط مسارات بلا سلاشات مكسورة |

> 💡 **فكرة:** قبل ما تكتب في ملف مهم، اكتبه في ملف مؤقت وبعدين بدّله — زي ما تحط النسخة الجديدة جنب القديمة قبل ما ترمي القديمة. كده لو البرنامج وقع نص الطريق، بياناتك الأصلية سليمة.

**✅little check**
- [ ] كتبت JSON فيه حروف عربية وفتحته ولقيت الحروف سليمة؟
- [ ] استخدمت `Path` بدل سلاشات مكتوبة بإيدك؟

---

### الدرس 5 — Comprehensions: كتابة أقصر وأوضح

تخيلك بتحضّر طبق وتقول: «هات لي كل الخضار اللي أخضر، وقطّعه قطع صغيرة». في Python تقدر تقول الجملة دي في سطر واحد بدل 5 أسطر حلقة. ده الـ **list comprehension**: `[عملية for عنصر in القائمة if شرط]`. بس لازم تفضل مقروء — لو السطر طال عن سطرين، ارجع للحلقة العادية. مش المقصود «أقصر كود ممكن»، المقصود «أوضح كود».

فيه كمان **dict comprehension** لبناء قاموس، و **set comprehension** لإزالة التكرارات. جرّب البدء بالحلقة العادية، وبعدين حوّلها لـ comprehension — هتتعود على الشكل من غير ما تخبط. ومع حالة شائعة: لو احتجت `else`، هو بييجي **قبل** `for` مش بعده: `"كبير" if n > 10 else "صغير"` جوّه الـ comprehension.

```python
numbers = [1, 2, 3, 4, 5, 6]

# الحلقة العادية
evens = []
for n in numbers:
    if n % 2 == 0:
        evens.append(n * 2)

# نفس الفكرة في comprehension
evens_short = [n * 2 for n in numbers if n % 2 == 0]

# مع else: لازم قبل for
labels = ["زوجي" if n % 2 == 0 else "فردي" for n in numbers]

# قاموس: الاسم → الطول
names = ["أحمد", "سارة", "محمد"]
lengths = {name: len(name) for name in names}

# مجموعة من غير تكرار
unique_last = {name[-1] for name in names}

print(evens, evens_short, labels, lengths, unique_last)
```

| النوع | الشكل |
|---|---|
| List | `[expr for x in items if cond]` |
| Dict | `{key: value for x in items}` |
| Set | `{expr for x in items}` |
| مع شرطين | `if c1 and c2` في الآخر |

> 💡 **فكرة:** اقرأ الـ comprehension من اليمين لليسار: «من القائمة، خُد اللي يناسب الشرط، واعمل فيه العملية». لو ما قدرتش تقرأه بصوت عالي، اكتبه حلقة عادية — الكود الواضح أهم من الكود القصير.

**✅little check**
- [ ] حوّلت حلقة كتبتها بنفسك لـ comprehension وقارنت النتيجة؟
- [ ] جرّبت تكتب `if/else` جوّه comprehension بالترتيب الصح؟

---

### الدرس 6 — ملفات CSV بـ csv module

الـ CSV زي **جدول Excel مكتوب بنص**: كل سطر صف، والفاصلة بين الخانات. إنت كتبت واحد بإيدك في الأسبوع 3، بس لو حطّيت فاصلة جوّه نص (زي «قهوة، كبيرة»)، السطر هيبوظ. عشان كده بنستخدم موديول `csv` — بيحفظ لك الفواصل والاقتباسات صح. والأنسب منه `csv.DictReader` / `csv.DictWriter`: بيخلي كل صف يطلع كـ **قاموس** بأسماء الأعمدة، فبدل `row[0]` تكتب `row["title"]` — أوضح بكتير.

نقطة مهمة للمستخدم العربي: افتح الملف بـ `encoding="utf-8-sig"` لو هتفتحه في Excel، عشان الحروف العربية ما تطلعش مربّعة. وكمان `newline=""` مع `DictWriter` عشان ما تطلعش أسطر فاضية بين الصفوف على Windows. وإنت محتاج `fieldnames` عشان تكتب header مرتب.

```python
import csv
from pathlib import Path

FILE = Path("expenses.csv")
FIELDS = ["title", "amount", "category"]

rows = [
    {"title": "قهوة", "amount": 25, "category": "أكل"},
    {"title": "أتوبيس", "amount": 10, "category": "مواصلات"}
]

# كتابة
with FILE.open("w", encoding="utf-8-sig", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=FIELDS)
    writer.writeheader()
    writer.writerows(rows)

# قراءة
with FILE.open("r", encoding="utf-8-sig", newline="") as f:
    reader = csv.DictReader(f)
    total = sum(int(row["amount"]) for row in reader)

print(f"الإجمالي: {total} جنيه")
```

| الحاجة | ليه |
|---|---|
| `DictReader` | صفوف كقواميس بأسماء أعمدة |
| `DictWriter` | كتابة بـ header مرتب |
| `utf-8-sig` | عشان Excel يقرأ العربي |
| `newline=""` | منع الأسطر الفاضية على Windows |

> 💡 **فكرة:** لو ملف CSV فيه نص فيه فاصلة، ما تحاولش تصلّحه بـ `split(",")`. استخدم `csv` وخلّي الموديول يفهم الاقتباسات عنك.

**✅little check**
- [ ] كتبت CSV فيه «قهوة، كبيرة» وقرأته صح من غير ما السطر ينكسر؟
- [ ] فتحت الملف في Excel ولقيت الحروف العربية سليمة؟

---

### الدرس 7 — التعامل مع API بـ requests

تخيلك بتطلب من مطعم تاني يبعث لك قائمة الأسعار: بدل ما تفتح المتصفح وتنسخها بإيدك، بعت نادل واحد رايح وجاي. مكتبة `requests` هي «النادل» ده في Python: تبعته بـ `requests.get(url)` ويرجّع لك الرد. إنت عملت نفس الحاجة في JS بـ `fetch` (الشهر 2)، والفكرة متطابقة: طلب → رد → تحويل JSON → عرض.

الفرق المهم هنا إنك لازم تحط `timeout=5` عشان ما تفضلش واقف للأبد لو النت مقطوع. وبعدين `response.raise_for_status()` — تصرخ لو الحالة 404 أو 500 (زي ما كنت بتفحص `response.ok`). وخلّي الـ `try/except` حوالين الكلام كله، لأن الشبكة مش مضمونة. ومع `params=` تقدر تضيف معاملات للرابط من غير ما تكتب `?` و `&` بإيدك.

```bash
python -m pip install requests
```

```python
import requests

URL = "https://api.exchangerate-api.com/v4/latest/EGP"

try:
    response = requests.get(URL, params={"base": "EGP"}, timeout=5)
    response.raise_for_status()
    data = response.json()

    rates = data.get("rates", {})
    for code in ["USD", "EUR", "SAR"]:
        print(f"1 جنيه = {rates.get(code, 0):.3f} {code}")

except requests.Timeout:
    print("الخادم اتأخر.. جرّب تاني بعد شوية")
except requests.RequestException as error:
    print(f"مشكلة في الطلب: {error}")
```

| الحاجة | المعنى |
|---|---|
| `get(url)` | اطلب البيانات |
| `params={}` | معاملات الرابط |
| `timeout=5` | ما تنتظرش أكتر من 5 ثواني |
| `raise_for_status()` | ارفض 4xx و 5xx |
| `.json()` | حوّل الرد لقاموس |

> 💡 **فكرة:** ما تكتبش API key جوّه الكود. حطّه في متغير بيئة واقرأه بـ `os.environ.get("API_KEY")`. كده لو رفعت المشروع على GitHub ما تكونش بعت سرّك للعالم.

**✅little check**
- [ ] جرّبت قطعت النت وشفت رسالة `Timeout` ظهرت بدل ما البرنامج يعلق؟
- [ ] غيّرت الرابط لواحد مش موجود وشفت `RequestException` بيطبع؟

---

### الدرس 8 — اختبارات وحدة بسيطة unittest

تخيلك قبل ما تقدّم طبخة، بتذوق منها ملعقة. الـ **Unit Test** هو «الملعقة» دي: بتجرّب دالة واحدة بس، وتقول لك «هي شغالة صح ولا لا». لما تضيف ميزة جديدة بعد أسبوع، تشغّل الاختبارات في ثانية وتعرف إنك ما كسرتش القديم. إنت في الشهر 3 شغّلت كود من Terminal، ودلوقتي هتكتب كود بيختبر كود.

مكتبة `unittest` جاهزة مع Python (ما تحتاجش تنزّل حزمة). تكتب كلاس بيرث من `unittest.TestCase`، وكل دالة اسمها يبدأ بـ `test_` هي اختبار. الدوال اللي بتتحقق تبدأ بـ `assert`: مثلًا `assertEqual` و `assertTrue` و `assertRaises` للأخطاء. شغّلها بـ `python -m unittest -v` وهتلاقي نقطة خضراء لكل اختبار نجح. لو ظهر `F` معناها فشل — اقرأ الرسالة، غالبًا بتقولك القيمة المتوقعة والقيمة اللي طلعت.

```python
# test_utils.py
import unittest
from utils import total_price

class TestTotalPrice(unittest.TestCase):
    def test_normal_case(self):
        self.assertEqual(total_price(25, 3), 75)

    def test_zero_quantity(self):
        self.assertEqual(total_price(25, 0), 0)

    def test_negative_price_raises(self):
        with self.assertRaises(ValueError):
            total_price(-5, 2)

if __name__ == "__main__":
    unittest.main()
```

```python
# utils.py
def total_price(price, quantity):
    if price < 0:
        raise ValueError("السعر ما يكونش سالب")
    return price * quantity
```

| التأكيد | المعنى |
|---|---|
| `assertEqual(a, b)` | a يساوي b |
| `assertTrue(x)` | x صح |
| `assertRaises(Error)` | متوقع يحصل خطأ |
| `assertIn(x, y)` | x موجود في y |

> 💡 **فكرة:** اكتب الاختبار **قبل** ما تصلّح خطأ: شغّله وشوفه فاشل، وبعدين صلّح الدالة لحد ما ينجح. دي أسهل طريقة تتيقّن إنك صلّحت المشكلة فعلًا مش بس غيّرت الكود.

**✅little check**
- [ ] شغّلت `python -m unittest -v` وشفت 3 اختبارات نجحوا؟
- [ ] كسرت دالة بالقصد وشفت الاختبار بيقول لك إيه المتوقع وإيه الطالع؟

---

## 🎯 مشروع الشهر — دفتر مصروفات من Terminal

**الملفات:** `main.py` + `expenses.py` + `storage.py` + `test_expenses.py` + `expenses.csv` + `requirements.txt`.

**المطلوب:**
1. كلاس `Expense` في `expenses.py` (الدرس 3) فيه `title` و `amount` و `category` و `mark_paid()`.
2. `storage.py` يقرأ ويكتب CSV بـ `csv.DictReader/DictWriter` (الدرس 6).
3. `main.py` يعرض قائمة: «أضف / اعرض / احذف / اجمع» ويستخدم `try/except` للمدخلات الغلط (الدرس 2).
4. `test_expenses.py` فيه 3 اختبارات على الأقل للدوال المهمة (الدرس 8).
5. كل الحزم في `requirements.txt` والبيئة `.venv` مش مرفوعة على GitHub.

**خطوة زيادة:** خلّي `main.py` يجيب سعر صرف اليوم بـ `requests` (الدرس 7) ويطبع المصروفات بالدولار كمان.

> لو `activate` أو `unittest` وقفوا معاك， ابعت رسالة لقناة الأسئلة `#اسأل-المعلم` مع رسالة الـ Terminal بالظبط، وأفكّكها لك 👍
