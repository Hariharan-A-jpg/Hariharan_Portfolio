export const CODE_BREAKER_QUESTIONS = [
  // ========================
  // JAVASCRIPT (6 questions)
  // ========================
  {
    id: 'js-easy-1',
    topic: 'JavaScript',
    difficulty: 'Easy',
    title: 'Array Length Off-By-One',
    prompt: 'Why does this loop print `undefined` at the end?',
    code: `const tools = ['React', 'Vite', 'Node'];
for (let i = 0; i <= tools.length; i++) {
  console.log(tools[i]);
}`,
    options: [
      'Using `<=` accesses index 3, which is out of bounds',
      '`const` arrays cannot be iterated with `for`',
      '`i++` skips the first element',
      '`tools.length` returns 2 instead of 3',
    ],
    correctIndex: 0,
    explanation:
      'Array indices run from `0` to `length - 1`. Using `i <= tools.length` reads `tools[3]`, which is `undefined`. Use `i < tools.length`.',
  },
  {
    id: 'js-easy-2',
    topic: 'JavaScript',
    difficulty: 'Easy',
    title: 'Loose Equality Surprise',
    prompt: 'What causes `isAuthorized` to evaluate to `true` unexpectedly?',
    code: `const userRole = 0;
if (userRole == false) {
  grantGuestAccess();
}`,
    options: [
      '`0 == false` is `true` due to type coercion',
      '`const` variables are always truthy',
      '`if` statements require parentheses around `false`',
      '`grantGuestAccess()` runs before the `if` check',
    ],
    correctIndex: 0,
    explanation:
      'JavaScript’s `==` coerces `false` to `0`, making `0 == false` evaluate to `true`. Always use strict equality `===` to avoid coercion bugs.',
  },
  {
    id: 'js-med-1',
    topic: 'JavaScript',
    difficulty: 'Medium',
    title: 'Missing Await in Async Map',
    prompt: 'Why does `results` contain Promises instead of JSON objects?',
    code: `async function fetchUsers(ids) {
  return ids.map(async (id) => {
    const res = await fetch(\`/api/users/\${id}\`);
    return res.json();
  });
}`,
    options: [
      '`Array.map` does not await async callbacks; wrap with `Promise.all`',
      '`fetch` cannot be called inside an arrow function',
      '`res.json()` is synchronous and throws inside `async`',
      'Template literals cannot be used in `fetch`',
    ],
    correctIndex: 0,
    explanation:
      'An `async` callback always returns a Promise, so `ids.map(...)` returns an array of Promises. Wrap it with `Promise.all(ids.map(...))`.',
  },
  {
    id: 'js-med-2',
    topic: 'JavaScript',
    difficulty: 'Medium',
    title: 'Stale State in React Update',
    prompt: 'Why does clicking once only increment `count` by 1 instead of 2?',
    code: `function handleDoubleIncrement() {
  setCount(count + 1);
  setCount(count + 1);
}`,
    options: [
      'Both calls read the same `count` snapshot; use `c => c + 1`',
      'React ignores the second `setCount` call in the same file',
      '`count + 1` mutates `count` directly',
      '`setCount` only accepts string values',
    ],
    correctIndex: 0,
    explanation:
      'State updates in React are batched using the current render’s `count` value. Pass a functional updater `setCount(prev => prev + 1)` so each update sees the latest value.',
  },
  {
    id: 'js-hard-1',
    topic: 'JavaScript',
    difficulty: 'Hard',
    title: 'Object Key Reference Trap',
    prompt: 'What is the bug in this cache implementation?',
    code: `const cache = {};
const keyA = { id: 1 };
const keyB = { id: 2 };
cache[keyA] = 'User A';
cache[keyB] = 'User B';
console.log(cache[keyA]);`,
    options: [
      'Plain object keys stringify to `"[object Object]"`, overwriting `keyA`',
      'Objects cannot be assigned string values in JS',
      '`cache` must be declared with `let` to store keys',
      '`console.log` clears object properties after reading',
    ],
    correctIndex: 0,
    explanation:
      'Plain JS objects convert non-string keys using `.toString()`, so both `keyA` and `keyB` become `"[object Object]"`. Use a `Map` or string IDs instead.',
  },
  {
    id: 'js-hard-2',
    topic: 'JavaScript',
    difficulty: 'Hard',
    title: 'Lexical Sort Gotcha',
    prompt: 'Why does `scores.sort()` return `[100, 25, 40, 5]`?',
    code: `const scores = [40, 100, 5, 25];
const sorted = scores.sort();`,
    options: [
      '`Array.prototype.sort()` sorts elements as UTF-16 strings by default',
      '`sort()` only sorts arrays of length 3 or less',
      'Numbers over 99 are placed at index 0',
      '`const` prevents numeric comparisons',
    ],
    correctIndex: 0,
    explanation:
      'Without a comparator, `.sort()` converts elements to strings (`"100"` < `"25"` < `"40"` < `"5"`). Pass `(a, b) => a - b` for numeric sorting.',
  },

  // ========================
  // PYTHON (6 questions)
  // ========================
  {
    id: 'py-easy-1',
    topic: 'Python',
    difficulty: 'Easy',
    title: 'Integer vs Float Division',
    prompt: 'Why does this function return `2` instead of `2.5`?',
    code: `def average_pair(a, b):
    return (a + b) // 2

print(average_pair(2, 3))`,
    options: [
      '`//` performs floor division; use `/` for true division',
      'Parentheses force integer rounding in Python',
      '`print` truncates decimal numbers',
      'Python functions cannot return floats without type hints',
    ],
    correctIndex: 0,
    explanation:
      'The `//` operator performs floor division (`5 // 2 == 2`). Use `/` (`5 / 2 == 2.5`) when you need floating-point precision.',
  },
  {
    id: 'py-easy-2',
    topic: 'Python',
    difficulty: 'Easy',
    title: 'Dictionary KeyError Risk',
    prompt: 'What happens when `user` does not contain `"role"`?',
    code: `user = {"name": "Hari"}
role = user["role"]`,
    options: [
      'It raises a `KeyError`; use `user.get("role", "guest")`',
      'It returns `None` automatically',
      'It creates `"role": None` inside `user`',
      'It raises a `SyntaxError`',
    ],
    correctIndex: 0,
    explanation:
      'Bracket access `dict[key]` raises `KeyError` if the key is missing. Use `user.get("role", "guest")` for safe fallback access.',
  },
  {
    id: 'py-med-1',
    topic: 'Python',
    difficulty: 'Medium',
    title: 'Mutable Default Argument',
    prompt: 'Why does the second call include `"a"` from the first call?',
    code: `def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

add_item("a")
print(add_item("b"))`,
    options: [
      'Default `bucket=[]` is created once at function definition and shared across calls',
      '`append` mutates global variables by default',
      'Lists in Python are immutable until returned',
      'Python caches the first return value automatically',
    ],
    correctIndex: 0,
    explanation:
      'Default mutable arguments are evaluated once when `def` executes. Use `bucket=None` and initialize `bucket = []` inside the function.',
  },
  {
    id: 'py-med-2',
    topic: 'Python',
    difficulty: 'Medium',
    title: 'Mutating List While Iterating',
    prompt: 'Why does `remove_evens([2, 4, 5, 6])` skip `4`?',
    code: `nums = [2, 4, 5, 6]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)`,
    options: [
      'Removing elements shifts subsequent items left, skipping the next index',
      '`%` has lower precedence than `==`',
      '`nums.remove` only removes the last matching value',
      '`for` loops iterate backwards in Python',
    ],
    correctIndex: 0,
    explanation:
      'Mutating a list while iterating shifts indices so the element after a removed item is skipped. Build a new list with a comprehension instead.',
  },
  {
    id: 'py-hard-1',
    topic: 'Python',
    difficulty: 'Hard',
    title: 'Late Binding Closure Bug',
    prompt: 'Why do all three lambdas print `2` instead of `0, 1, 2`?',
    code: `funcs = [lambda: i for i in range(3)]
for f in funcs:
    print(f())`,
    options: [
      'Lambdas capture `i` by reference, which equals `2` when the loop ends',
      '`range(3)` only yields `2` inside list comprehensions',
      'Lambdas cannot read variables from comprehensions',
      'Calling `f()` mutates `funcs` in place',
    ],
    correctIndex: 0,
    explanation:
      'Python closures are late-binding: `i` is looked up when `f()` is called, after the loop finishes (`i == 2`). Bind it early via `lambda i=i: i`.',
  },
  {
    id: 'py-hard-2',
    topic: 'Python',
    difficulty: 'Hard',
    title: 'Shallow Copy Nested Mutation',
    prompt: 'Why does modifying `copy_cfg["tags"]` also change `cfg["tags"]`?',
    code: `cfg = {"tags": ["ai"]}
copy_cfg = cfg.copy()
copy_cfg["tags"].append("ml")`,
    options: [
      '`.copy()` creates a shallow copy; nested lists still share the same reference',
      '`.copy()` returns an alias to the exact same dict',
      'Dictionaries cannot be copied in Python',
      '`.append()` always writes to the original variable',
    ],
    correctIndex: 0,
    explanation:
      '`dict.copy()` only copies top-level references, so nested objects like `tags` are shared. Use `copy.deepcopy(cfg)` for independent nested data.',
  },

  // ========================
  // JAVA (6 questions)
  // ========================
  {
    id: 'java-easy-1',
    topic: 'Java',
    difficulty: 'Easy',
    title: 'String Reference Comparison',
    prompt: 'Why might `input == "admin"` return `false` even when `input` is `"admin"`?',
    code: `String input = new String("admin");
if (input == "admin") {
    System.out.println("Welcome");
}`,
    options: [
      '`==` compares object references, not string contents; use `.equals()`',
      'Strings in Java are mutable and change on comparison',
      '`new String()` converts text to lowercase',
      '`if` requires `===` for Strings',
    ],
    correctIndex: 0,
    explanation:
      'In Java, `==` checks whether two references point to the exact same object in memory. Always compare String content using `"admin".equals(input)`.',
  },
  {
    id: 'java-easy-2',
    topic: 'Java',
    difficulty: 'Easy',
    title: 'Missing Break in Switch',
    prompt: 'What does this code print when `level` is `1`?',
    code: `int level = 1;
switch (level) {
    case 1: System.out.print("Easy ");
    case 2: System.out.print("Medium ");
    default: System.out.print("Done");
}`,
    options: [
      '`Easy Medium Done` due to switch fall-through without `break`',
      'Only `Easy`',
      'Compile error because `default` is last',
      'Only `Done`',
    ],
    correctIndex: 0,
    explanation:
      'Classic Java `switch` statements fall through to subsequent cases unless you add `break;` (or use arrow-case syntax `case 1 -> ...`).',
  },
  {
    id: 'java-med-1',
    topic: 'Java',
    difficulty: 'Medium',
    title: 'NullPointerException Risk',
    prompt: 'Which line risks a `NullPointerException` if `status` can be `null`?',
    code: `String status = fetchStatus();
if (status.equals("ACTIVE")) {
    activate();
}`,
    options: [
      'Calling `status.equals(...)` when `status` is `null`; invert to `"ACTIVE".equals(status)`',
      '`fetchStatus()` cannot return `null`',
      'String literals like `"ACTIVE"` can be `null`',
      '`activate()` runs before the `if` condition',
    ],
    correctIndex: 0,
    explanation:
      'Calling `.equals()` on a `null` reference throws `NullPointerException`. Using `"ACTIVE".equals(status)` safely returns `false` if `status` is `null`.',
  },
  {
    id: 'java-med-2',
    topic: 'Java',
    difficulty: 'Medium',
    title: 'Integer Division Truncation',
    prompt: 'Why is `ratio` equal to `0.0` instead of `0.75`?',
    code: `int passed = 3;
int total = 4;
double ratio = passed / total;`,
    options: [
      '`passed / total` performs integer division (`0`) before widening to `double`',
      '`double` cannot store values less than `1.0`',
      '`total` must be `final` for division',
      'Java rounds down all `/` operations',
    ],
    correctIndex: 0,
    explanation:
      'Because both `passed` and `total` are `int`, `3 / 4` evaluates to `0` first. Cast one operand: `(double) passed / total`.',
  },
  {
    id: 'java-hard-1',
    topic: 'Java',
    difficulty: 'Hard',
    title: 'ConcurrentModificationException',
    prompt: 'Why does this loop throw `ConcurrentModificationException`?',
    code: `List<String> items = new ArrayList<>(List.of("a", "b", "c"));
for (String s : items) {
    if (s.equals("b")) items.remove(s);
}`,
    options: [
      'Modifying an `ArrayList` directly during an enhanced `for-each` invalidates its iterator',
      '`List.of` returns an empty list',
      '`items.remove(s)` only accepts integer indices',
      'Strings cannot be removed inside `if` blocks',
    ],
    correctIndex: 0,
    explanation:
      'Enhanced `for` loops use an internal `Iterator` that fails fast if the list is structurally modified directly. Use `items.removeIf(...)` or `Iterator.remove()`.',
  },
  {
    id: 'java-hard-2',
    topic: 'Java',
    difficulty: 'Hard',
    title: 'Integer Cache Trap',
    prompt: 'Why does `a == b` print `true` while `c == d` prints `false`?',
    code: `Integer a = 100, b = 100;
Integer c = 200, d = 200;
System.out.println((a == b) + " " + (c == d));`,
    options: [
      'Java caches `Integer` objects from `-128` to `127`; `200` creates two distinct objects',
      '`200` overflows `Integer`',
      '`==` only works on odd numbers above 127',
      'Autoboxing turns `200` into a `Long`',
    ],
    correctIndex: 0,
    explanation:
      '`Integer.valueOf` caches values between `-128` and `127`. Outside that range, new `Integer` instances are allocated, so `==` compares references instead of values.',
  },

  // ========================
  // SQL (6 questions)
  // ========================
  {
    id: 'sql-easy-1',
    topic: 'SQL',
    difficulty: 'Easy',
    title: 'Comparing With NULL',
    prompt: 'Why does this query return 0 rows even when deleted_at has NULLs?',
    code: `SELECT id, email
FROM users
WHERE deleted_at = NULL;`,
    options: [
      '`= NULL` evaluates to UNKNOWN; use `WHERE deleted_at IS NULL`',
      '`SELECT` cannot filter date columns',
      '`NULL` must be wrapped in single quotes',
      '`WHERE` only supports `!=` for timestamps',
    ],
    correctIndex: 0,
    explanation:
      'In SQL three-valued logic, anything compared to `NULL` with `=` yields `UNKNOWN`. Always check nullability using `IS NULL` or `IS NOT NULL`.',
  },
  {
    id: 'sql-easy-2',
    topic: 'SQL',
    difficulty: 'Easy',
    title: 'Missing WHERE in UPDATE',
    prompt: 'What is the dangerous bug in this SQL statement?',
    code: `UPDATE accounts
SET role = 'admin';`,
    options: [
      'Without a `WHERE` clause, every single row in `accounts` becomes `admin`',
      '`SET` must come after `WHERE`',
      'Single quotes are invalid in `UPDATE`',
      'It only updates the first row in the table',
    ],
    correctIndex: 0,
    explanation:
      'An `UPDATE` without a `WHERE` clause modifies all rows in the table. Always specify a targeted condition like `WHERE id = 42`.',
  },
  {
    id: 'sql-med-1',
    topic: 'SQL',
    difficulty: 'Medium',
    title: 'WHERE vs HAVING With Aggregates',
    prompt: 'Why does this query fail with a syntax/grouping error?',
    code: `SELECT department, COUNT(*) AS emp_count
FROM employees
WHERE COUNT(*) > 5
GROUP BY department;`,
    options: [
      'Aggregate filters must go in `HAVING` after `GROUP BY`, not in `WHERE`',
      '`COUNT(*)` cannot be aliased as `emp_count`',
      '`GROUP BY` must appear before `FROM`',
      '`>` cannot be used with `COUNT(*)`',
    ],
    correctIndex: 0,
    explanation:
      '`WHERE` filters individual rows before grouping occurs. Use `HAVING COUNT(*) > 5` after `GROUP BY department` to filter grouped results.',
  },
  {
    id: 'sql-med-2',
    topic: 'SQL',
    difficulty: 'Medium',
    title: 'LEFT JOIN Turned Into INNER JOIN',
    prompt: 'Why are customers with zero orders missing from this `LEFT JOIN`?',
    code: `SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'paid';`,
    options: [
      'Filtering `o.status = \'paid\'` in `WHERE` drops rows where `o` is `NULL`',
      '`LEFT JOIN` never returns unmatched rows',
      'Table aliases `c` and `o` cannot be single letters',
      '`ON` must use `==` instead of `=`',
    ],
    correctIndex: 0,
    explanation:
      'Moving `o.status = \'paid\'` into the `WHERE` clause eliminates unmatched `NULL` rows from the `LEFT JOIN`. Put that condition inside the `ON` clause instead.',
  },
  {
    id: 'sql-hard-1',
    topic: 'SQL',
    difficulty: 'Hard',
    title: 'NOT IN With NULL Subquery',
    prompt: 'Why does this `NOT IN` query return zero rows when `banned_users` contains one `NULL`?',
    code: `SELECT id FROM users
WHERE id NOT IN (SELECT user_id FROM banned_users);`,
    options: [
      '`id NOT IN (1, NULL)` evaluates to `UNKNOWN`, returning no rows; use `NOT EXISTS`',
      '`NOT IN` only works on text columns',
      'Subqueries cannot be used inside `WHERE`',
      '`SELECT id` requires `DISTINCT` with `NOT IN`',
    ],
    correctIndex: 0,
    explanation:
      '`x NOT IN (1, NULL)` expands to `x != 1 AND x != NULL`, which is always `UNKNOWN` (`false` in `WHERE`). Use `NOT EXISTS` or filter `WHERE user_id IS NOT NULL`.',
  },
  {
    id: 'sql-hard-2',
    topic: 'SQL',
    difficulty: 'Hard',
    title: 'COUNT(*) vs COUNT(column)',
    prompt: 'Why do these two counts return different numbers?',
    code: `SELECT COUNT(*) AS total_rows,
       COUNT(phone) AS phone_count
FROM contacts;`,
    options: [
      '`COUNT(*)` counts all rows, whereas `COUNT(phone)` ignores rows where `phone` is `NULL`',
      '`COUNT(phone)` counts unique phone numbers only',
      '`COUNT(*)` skips rows with empty strings',
      '`COUNT(phone)` fails if `phone` is not indexed',
    ],
    correctIndex: 0,
    explanation:
      '`COUNT(*)` counts every row in the result set, while `COUNT(column)` skips `NULL` values in that column.',
  },
];
