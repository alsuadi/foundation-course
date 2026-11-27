# الشهر 6 — قواعد البيانات

> إنت لحد دلوقتي بتحفظ مصروفاتك في CSV، وده تمام للبداية. بس تخيل معايا: لو حذفت صف من نص الملف، أو حطّيت فئة مكتوبة غلط، مفيش حد هيمنعك. قاعدة البيانات زي **ثلاجة ذكية**: ليها رفوف مرتّبة (جداول)، وقواعد تمنعك تحط حاجة في غير مكانها، وتقدر تسألها سؤال معقد وتردّ لك في ثانية. الشهر ده بننتقل من «ملف نصوص» لـ «قاعدة بيانات علائقية». هعمل معاك خطوة خطوة، وقوللي لو الاستعلام غمق.

**اللي هتبنيه في آخر الشهر:** دفتر مصروفات بقاعدة بيانات، فئات منفصلة، واستعلامات آمنة.

---

### الدرس 1 — الجداول والأنواع: الثلاجة المرتّبة

تخيل الثلاجة: الرفّ الأول للخضار، والتاني للألبان، والتالت للحلويات. كل رفّ له «المسموح فيه» وطريقة ترتيب. في قاعدة البيانات، الرفّ = **الجدول (table)**، وكل خانة = **عمود (column)**، وكل حاجة مخزّنة = **صف (row)**. ولازم تقول للثلاجة إيه نوع كل خانة: نص (`TEXT`)، رقم صحيح (`INTEGER`)، رقم عشري (`REAL`). لو قلت «المبلغ نص»، مش هتقدر تجمعه بسهولة.

إنت هتستخدم **SQLite**: قاعدة بيانات صغيرة سليمة موجودة جوه Python، ما تحتاجش خادم ولا تثبيت. تخيلها «ثلاجة شخصية» تكفيك إنت وشغلك. أول حاجة تفتح اتصال بـ `sqlite3.connect("expenses.db")`، وتنفّذ أمر CREATE TABLE بـ `cursor.execute(...)`. ولاحظ إننا بنكتب `IF NOT EXISTS` عشان ما نرميش الجدول لو موجود.

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS expenses (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    title    TEXT NOT NULL,
    amount   REAL NOT NULL,
    category TEXT
)
""")

conn.commit()
conn.close()
print("الثلاجة جاهزة")
```

| النوع | متى تستخدمه |
|---|---|
| `TEXT` | اسم، فئة، تاريخ كنص |
| `INTEGER` | عدد صحيح (id، كمية) |
| `REAL` | رقم عشري (مبلغ، نسبة) |
| `PRIMARY KEY` | معرّف فريد لكل صف |
| `AUTOINCREMENT` | يزيده رقم تلقائيًا |

> 💡 **فكرة:** قبل ما تكتب `CREATE TABLE`، ارسم الجدول على ورقة: اسم كل عمود ونوعه. الدقيقتين دول بيوفّروا ساعات بعدين لما تكتشف إنك حطّيت المبلغ `TEXT` واضطررت تغيّره.

**✅little check**
- [ ] نفّذت الكود ولقيت ملف `expenses.db` اتحقق في المجلد؟
- [ ] غيّرت `amount` لـ `INTEGER` وفهمت إيه اللي هيحصل للكسور؟

---

### الدرس 2 — CRUD: أربع عمليات بس

تخيل الثلاجة تاني: تحط حاجة (**Create**)، تشوف إيه اللي جوه (**Read**)، تبدّل حاجة (**Update**)، وتشيل حاجة (**Delete**). دول الـ **CRUD**، وأي تطبيق في الدنيا بيشتغل على الأقل بالأربع دول. في SQL بنكتبهم بـ `INSERT` و `SELECT` و `UPDATE` و `DELETE`.

القاعدة الذهبية اللي اتعلمتها في الأسبوع 4: **ما تكتبش قيم المستخدم جوّه نص الاستعلام**. بدل `"... VALUES ('" + title + "')"` تكتب `"... VALUES (?, ?)"` وتمرّر القيم في tuple. ده اسمه **parameters**، وبيمنع الـ SQL Injection. تخيله زي ما تكتب العلامة على علبة بدل ما تفتحها وتحط إيدك جوه. وكمان `SELECT *` مريح للاختبار، بس في الكود الحقيقي اكتب الأعمدة اللي محتاجها بس.

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
cursor = conn.cursor()

# Create
cursor.execute(
    "INSERT INTO expenses (title, amount, category) VALUES (?, ?, ?)",
    ("قهوة", 25.0, "أكل")
)
new_id = cursor.lastrowid

# Read
cursor.execute("SELECT id, title, amount FROM expenses WHERE category = ?", ("أكل",))
for row in cursor.fetchall():
    print(row)

# Update
cursor.execute("UPDATE expenses SET amount = ? WHERE id = ?", (30.0, new_id))

# Delete
cursor.execute("DELETE FROM expenses WHERE id = ?", (new_id,))

conn.commit()
conn.close()
```

| العملية | الأمر | تذكير |
|---|---|---|
| Create | `INSERT INTO ... VALUES (?, ?)` | `lastrowid` يعطيك المعرّف |
| Read | `SELECT ... WHERE ...` | `fetchall()` / `fetchone()` |
| Update | `UPDATE ... SET ... WHERE` | ما تنساش `WHERE`! |
| Delete | `DELETE FROM ... WHERE` | ما تنساش `WHERE`! |

> 💡 **فكرة:** لو نسيت `WHERE` في `UPDATE` أو `DELETE`، هتعدّل/تمسح كل الصفوف. جرّب الاستعلام أول بـ `SELECT` بنفس الشرط، وشوف كام صف هيطلعوا، وبعدين بدّله لـ `UPDATE`.

**✅little check**
- [ ] أضفت صف وقرأته وعدّلته ومسحته بنفس السكربت؟
- [ ] جرّبت تكتب اسم فيه علامة تنصيص (`'`) وشفت الـ parameter بيحميك؟

---

### الدرس 3 — التصميم العلائقي والـ JOIN

تخيلك في المطبخ عندك ورقة فيها الفئات («أكل، مواصلات، ترفيه») وورقة فيها المصروفات. لو كتبت اسم الفئة في كل صف مصروف، هتكرر الكلام، ولو غيّرت الاسم («أكل» لـ «طعام») هتعدّل 100 صف. الحل إنك تحط الفئات في جدول لوحده وتكتب في المصروفات **رقم الفئة بس** (`category_id`). ده اسمه **العلاقة واحد لكثير**: فئة واحدة ليها مصروفات كتير. الرقم اللي بيوضّح العلاقة اسمه **Foreign Key**.

دلوقتي عايز أطبع «اسم المصروف + اسم فئته». هنا بيجي الـ **JOIN**: تخيلك بتجمع الورقتين جنب بعض على الترابيزة ومع كل مصروف بتلصق الفئة اللي رقمها مطابق. `INNER JOIN` يطلع الصفوف اللي ليها فئة بس، و `LEFT JOIN` يطلع كل المصروفات حتى اللي مفيش فئة معروفة (هيطلع `NULL` مكان الاسم). جرّب الاتنين وشوف الفرق بنفسك.

```sql
CREATE TABLE IF NOT EXISTS categories (
    id   INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

INSERT OR IGNORE INTO categories (id, name) VALUES (1, 'أكل'), (2, 'مواصلات');

SELECT e.title, e.amount, c.name AS category
FROM expenses AS e
INNER JOIN categories AS c ON e.category_id = c.id;
```

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
conn.execute("PRAGMA foreign_keys = ON")   # فعّل حماية العلاقات
cursor = conn.cursor()

for row in cursor.execute("""
    SELECT e.title, e.amount, c.name
    FROM expenses e
    LEFT JOIN categories c ON e.category_id = c.id
"""):
    print(row)

conn.close()
```

| المفهوم | المعنى |
|---|---|
| `PRIMARY KEY` | معرّف فريد في الجدول |
| `FOREIGN KEY` | إشارة لصف في جدول تاني |
| `INNER JOIN` | بس اللي لقي له مقابل |
| `LEFT JOIN` | كل اللي في الشمال + المقابل إن وُجد |
| `1:N` | فئة واحدة، مصروفات كتير |

> 💡 **فكرة:** لو الـ JOIN رجّع صفوف مكررة أو صفوف ناقصة، اطبع الجدولين لوحدهم أولًا (`SELECT * FROM ...`) وتأكد إن الـ ids متطابقة فعلًا. غالبًا المشكلة في رقم غلط مش في الـ JOIN نفسه.

**✅little check**
- [ ] عملت جدول `categories` وربطت المصروفات بيه بـ `category_id`؟
- [ ] قارنت نتيجة `INNER JOIN` بـ `LEFT JOIN` على نفس البيانات؟

---

### الدرس 4 — تطبيق CRUD من Terminal

تخيلك بتفتح دفتر قديم وتكتب في أول صفحة «1 أضف، 2 اعرض، 3 عدّل، 4 احذف، 5 اخرج». كل رقم بينقلك لشاشة مختلفة. الـ **تطبيق CRUD** كده بالظبط: قائمة بسيطة على Terminal، وكل اختيار بينادي دالة. إنت كتبت نفس الفكرة بالـ CSV في الشهر 4، والفرق دلوقتي إن قاعدة البيانات هي اللي بتحفظ وتتحقق، فأنت كتبت كود أقل.

نظّم الكود في دوال: `add_expense()` و `list_expenses()` و `update_expense()` و `delete_expense()`. كل دالة تفتح اتصال وتغلقه (أو تستخدم `with sqlite3.connect(...)`). اطبع الأرقام بترتيب واضح، واستخدم `input()` مع `try/except` عشان لو المستخدم كتب «abc» مكان المبلغ، البرنامج ما يقعش. دي ترجمة مباشرة لدرس الأخطاء في الشهر 4.

```python
import sqlite3

DB = "expenses.db"

def list_expenses():
    with sqlite3.connect(DB) as conn:
        rows = conn.execute(
            "SELECT id, title, amount FROM expenses ORDER BY id"
        ).fetchall()
    for rid, title, amount in rows:
        print(f"{rid}. {title} — {amount} جنيه")

def add_expense(title, amount):
    with sqlite3.connect(DB) as conn:
        conn.execute(
            "INSERT INTO expenses (title, amount) VALUES (?, ?)",
            (title, amount)
        )

while True:
    print("\n1) اعرض  2) أضف  3) اخرج")
    choice = input("اختر رقم: ")
    if choice == "1":
        list_expenses()
    elif choice == "2":
        try:
            add_expense(input("الاسم: "), float(input("المبلغ: ")))
        except ValueError:
            print("المبلغ لازم يكون رقم")
    elif choice == "3":
        break
    else:
        print("اختر من 1 لـ 3 بس")
```

| الدالة | بتعمل إيه |
|---|---|
| `list_expenses()` | عرض كل الصفوف |
| `add_expense()` | إضافة صف |
| `with sqlite3.connect()` | فتح وإغلاق تلقائي |
| `float(input())` | تحويل النص لرقم |

> 💡 **فكرة:** اطبع النتيجة في مكان واحد، وخلّي الدوال ترجّع بيانات بدل ما تطبع هي. كده تقدر تستخدم نفس الدالة في Terminal أو في صفحة ويب بعدين من غير ما تعيد كتابتها.

**✅little check**
- [ ] شغّلت القائمة وأضفت مصروف وظهر في العرض؟
- [ ] كتبت «abc» في المبلغ وشفت الرسالة بدل ما البرنامج ينهار؟

---

### الدرس 5 — القيود والفهارس

تخيل الثلاجة ليها قواعد مكتوبة على الباب: «اللبن ما يتحطش على الباب السفلي»، «كل علبة لازم ليها تاريخ». الـ **Constraints** (القيود) بالظبط كده: قواعد بيطبّقها الخادم (SQLite) قبل ما يقبل أي صف. `NOT NULL` معناها «الخانة ما تتحطش فاضية»، `UNIQUE` معناها «ما يتكررش»، و `CHECK` معناها «القيمة لازم تناسب شرط». لو حاولت تخالف القاعدة، SQLite هيصرخ فيك — وده كويس، لأنه بيمنع بيانات غلط من أول لحظة.

أما **الـ Index** فهو «كراسة العناوين» بتاعة الثلاجة: بدل ما تفتح كل علبة عشان تلاقي «القهوة»، تروح للكراسة وتطلع على طول. بتعمله بـ `CREATE INDEX idx_expenses_title ON expenses(title)`. العيب الوحيد: كل ما تضيف صف، الكراسة تتحدّث شوية، فما تعملش index لكل عمود — بس للأعمدة اللي بتسأل عليها كتير. وجرّب `EXPLAIN QUERY PLAN` قبل وبعد عشان تشوف الفرق.

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS products (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL UNIQUE,
    price REAL CHECK (price >= 0)
)
""")

cursor.execute("CREATE INDEX IF NOT EXISTS idx_expenses_title ON expenses(title)")

try:
    cursor.execute("INSERT INTO products (name, price) VALUES (?, ?)", ("قهوة", -5))
except sqlite3.IntegrityError as error:
    print("القاعدة منعت الإدراج:", error)

for row in cursor.execute("EXPLAIN QUERY PLAN SELECT * FROM expenses WHERE title = ?", ("قهوة",)):
    print(row)

conn.commit()
conn.close()
```

| القيد / الفهرس | المعنى |
|---|---|
| `NOT NULL` | لازم فيه قيمة |
| `UNIQUE` | ما يتكررش |
| `CHECK` | شرط لازم يتحقق |
| `FOREIGN KEY` | لازم يشير لصف موجود |
| `CREATE INDEX` | بحث أسرع |

> 💡 **فكرة:** القيود مش «تضييق على نفسك»، هي «موافقة مسبقة مع البيانات». كل قاعدة بتنفّذها هنا، ما هتكتبش بدلها `if` في 5 أماكن في الكود.

**✅little check**
- [ ] جرّبت تضيف سعر سالب وشفت `CHECK` بيمنعك؟
- [ ] عملت index على عمود `title` وقارنت `EXPLAIN QUERY PLAN` قبله وبعده؟

---

### الدرس 6 — دوال التجميع COUNT/SUM/AVG

تخيلك بتسأل الثلاجة: «عندك كام علبة؟» (`COUNT`)، «الوزن الكلي كام؟» (`SUM`)، «متوسط وزن العلبة كام؟» (`AVG`). دوال التجميع بتاخد مجموعة صفوف وترجّع رقم واحد. إنت عملت نفس الحاجة بـ pandas في الشهر 5، والفكرة متطابقة — بس هنا داخل قاعدة البيانات، يعني قاعدة البيانات هي اللي بتحسب قبل ما ترسل لك النتيجة (أسرع وأقل نقل بيانات).

مع `GROUP BY` بتقسّم النتائج قبل الجمع: «لكل فئة، الإجمالي كام؟». ومع `HAVING` بتفلترة **بعد** التجميع — ده الفرق بينه وبين `WHERE`: الـ `WHERE` بيشيل صفوف قبل ما نجمع، والـ `HAVING` بيشيل مجموعات بعد الجمع. لو سألت «الفئات اللي إجماليها أكتر من 50»، هنا بتستخدم `HAVING SUM(amount) > 50`. جرّب تكتبها بـ `WHERE` وشوف لأنه مش هتشتغل — هتفهم الفرق فورًا.

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
cursor = conn.cursor()

print(cursor.execute("SELECT COUNT(*) FROM expenses").fetchone()[0])
print(cursor.execute("SELECT SUM(amount), AVG(amount) FROM expenses").fetchone())

for row in cursor.execute("""
    SELECT category, COUNT(*) AS times, SUM(amount) AS total
    FROM expenses
    GROUP BY category
    HAVING SUM(amount) > 20
    ORDER BY total DESC
"""):
    print(row)

conn.close()
```

| الدالة | السؤال |
|---|---|
| `COUNT(*)` | عدد الصفوف |
| `SUM(x)` | المجموع |
| `AVG(x)` | المتوسط |
| `MIN` / `MAX` | الأقل والأعلى |
| `GROUP BY` | قسّم قبل الحساب |
| `HAVING` | صفّي المجموعات |

> 💡 **فكرة:** لو `AVG` رجّع لك 0 أو قيمة غريبة، افحص نوع العمود. لو المبلغ `TEXT`، SQLite هيحسب بطريقة مش متوقعة. راجع `CREATE TABLE` من الدرس 1.

**✅little check**
- [ ] جرّبت `GROUP BY` و `HAVING` على مصروفاتك؟
- [ ] حاولت تكتب شرط الإجمالي في `WHERE` وفهمت ليه ما اشتغلش؟

---

### الدرس 7 — الاستعلامات الفرعية subqueries

تخيلك بتسأل: «هات لي المصروفات اللي قيمتها أكبر من متوسط كل المصروفات». السؤال فيه سؤال جوّه: الأول: المتوسط كام؟ والتاني: مين أكبر منه؟ الـ **subquery** بالظبط كده — استعلام جوّه استعلام. تكتبه جوّه الأقواس: `WHERE amount > (SELECT AVG(amount) FROM expenses)`. تخيله زي ما تسأل النادل «هات الطبقات اللي أغلى من متوسط الطبقات» — هو هيحسب المتوسط الأول في صمت، وبعدين يختار.

فيه شكلين تانيين هتقابلهم كتير: `IN` («اللي اسمه موجود في القائمة دي») و `EXISTS` («لو فيه على الأقل صف واحد…»). الفرق بينهم بسيط: `IN` بيقارن القيم، و `EXISTS` بيسأل «فيه ولا لا» وبيوقف أول ما يلاقي. استخدم `EXISTS` لو الجدول الداخلي كبير. وجرّب تكتب الاستعلام من جوه لبرّه: اكتب الاستعلام الصغير لوحده واطبعه، وبعدين حطّه جوّه الكبير — دي أسهل طريقة ما تضيعش.

```python
import sqlite3

conn = sqlite3.connect("expenses.db")
cursor = conn.cursor()

print("المتوسط:", cursor.execute("SELECT AVG(amount) FROM expenses").fetchone()[0])

for row in cursor.execute("""
    SELECT title, amount
    FROM expenses
    WHERE amount > (SELECT AVG(amount) FROM expenses)
    ORDER BY amount DESC
"""):
    print("فوق المتوسط:", row)

for row in cursor.execute("""
    SELECT e.title
    FROM expenses e
    WHERE EXISTS (
        SELECT 1 FROM categories c
        WHERE c.id = e.category_id AND c.name = 'أكل'
    )
"""):
    print("من فئة أكل:", row)

conn.close()
```

| الأداة | المعنى |
|---|---|
| `(SELECT ...)` | استعلام جوّه استعلام |
| `IN (...)` | القيمة موجودة في القائمة |
| `NOT IN` | مش موجودة |
| `EXISTS` | فيه صف واحد على الأقل |
| `ANY / ALL` | مقارنة مع كل القيم |

> 💡 **فكرة:** لو الـ subquery رجّع أكتر من قيمة والاستعلام الخارجي بيستقبل قيمة واحدة، هتلاقي خطأ «subquery returns more than one row». استخدم `IN` بدل `=` في الحالة دي.

**✅little check**
- [ ] طلعت المصروفات اللي فوق المتوسط بـ subquery؟
- [ ] كتبت استعلام بـ `EXISTS` وشرحت لحد تاني إزاي بيشتغل؟

---

### الدرس 8 — ربط Python بـ SQLite باحتراف

الدرس 1 فتح اتصال بسيط، ودلوقتي هنعملها بطريقة «تصلح للعمل الحقيقي». تخيلك بتدخل المطبخ: بتفتح الباب، بتستخدم الأدوات، وبتقفل الباب حتى لو حصل حريق. الـ `with sqlite3.connect(...)` بيقفل الاتصال تلقائيًا، والـ `with conn:` بيعمل **معاملة (transaction)**: لو أي حاجة غلط في النص، كل التعديلات تترجّع زي ما كانت — بالظبط زي ما تلغي الطلب كله لو طبق واحد اتغلط فيه.

نقطة تانية مهمة: `conn.row_factory = sqlite3.Row` بيخلي الصفوف تتقرأ بالاسم (`row["title"]`) بدل الترقيم (`row[0]`) — أوضح بكتير وبيذكّرك بالـ `DictReader` في الشهر 4. وكمان فعّل `PRAGMA foreign_keys = ON` في كل اتصال، لأن SQLite ما بيطبّقش العلاقات إلا لو طلبت ده صراحة. وخلّي بالك: `commit()` معناها «وافق على التعديلات»، و `rollback()` معناها «الغِها».

```python
import sqlite3
from pathlib import Path

DB = Path(__file__).parent / "expenses.db"

def get_connection():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def add_with_category(title, amount, category_id):
    with get_connection() as conn:
        conn.execute(
            "INSERT INTO expenses (title, amount, category_id) VALUES (?, ?, ?)",
            (title, amount, category_id)
        )
    # الـ with يعمل commit تلقائي، أو rollback لو حصل خطأ

def read_all():
    with get_connection() as conn:
        return conn.execute(
            "SELECT title, amount FROM expenses ORDER BY id"
        ).fetchall()

for row in read_all():
    print(row["title"], row["amount"])
```

| الحاجة | الفايدة |
|---|---|
| `with sqlite3.connect()` | إغلاق تلقائي |
| `with conn:` | معاملة آمنة (commit/rollback) |
| `row_factory` | قراءة بالاسم |
| `PRAGMA foreign_keys` | تفعيل العلاقات |
| `?` placeholders | حماية من الحقن |

> 💡 **فكرة:** لو هتضيف 3 صفوف ولازم يكونوا «كلهم أو ولا واحد»، حطّهم في نفس `with conn:`. لو واحد فشل، التلاتة يترجعوا — بالظبط زي طلب مطعم كامل ما يتقدّمش ناقص.

**✅little check**
- [ ] كتبت دالة `get_connection()` واستخدمت `row["title"]` بدل `row[0]`؟
- [ ] جرّبت تسبب خطأ جوّه `with conn:` وشفت التعديلات ما اتحفظتش؟

---

## 🎯 مشروع الشهر — دفتر مصروفات بقاعدة بيانات

**الملفات:** `db.py` + `app.py` + `expenses.db` + `README.md`.

**المطلوب:**
1. `db.py` فيه `get_connection()` و 4 دوال CRUD بالمعاملات `?` (الدرس 8).
2. جدول `categories` وجدول `expenses` بينهم علاقة `FOREIGN KEY` (الدرس 3).
3. قيود `NOT NULL` و `CHECK(amount >= 0)` وفهرس على `title` (الدرس 5).
4. `app.py` يعرض قائمة Terminal: أضف، اعرض، عدّل، احذف، إحصائيات (COUNT/SUM/AVG)، وخروج.
5. استعلامين متقدمين: واحد بـ `GROUP BY` وواحد بـ `EXISTS` أو subquery.

**خطوة زيادة:** اربط المشروع بتقرير الشهر 5: صدّر بيانات SQLite إلى CSV بـ `csv.writer` وشغّل `report.py` عليه.

> لو `FOREIGN KEY` أو الـ `with conn:` وقفوا معاك، ابعت الكود ورسالة الخطأ لقناة الأسئلة `#اسأل-المعلم` وأفكّكها لك 👍
