# Lab 3 — Answers

## Part 1 — Feel the Duplication

Checkpoint 1: the output matches.

**Question 1.** I edited 2 places: `addCredits()` in `Student` and `addCredits()` in `GraduateStudent`. With exchange students and doctoral students in their own copied classes, it would be 4 places, one per copy, and forgetting one would give a class with a different rule.

## Part 2 — Refactor With `extends`

**Prediction 1.**

```text
true true true
Awa (S-001): 18 credits
Fatou (G-001): 15 credits
```

`GraduateStudent` now uses the `addCredits()` and `describe()` of `Student`, so Fatou has the limit of 21 and no advisor in her description. The run gives the same output.

### 2.1 The Order of Construction

**Question 2.**

```text
'super' must be called before accessing 'this' in the constructor of a derived class. ts(17009)
```

**Prediction 2.** No, I think it will stop this time.

**Question 3.** The program stops with:

```text
ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
```

A `GraduateStudent` is first a `Student`: `super(name, id)` builds the base part of the object (`name`, `id`, `credits`). Before that, the object is not ready, so JavaScript does not let the constructor use `this`.

### 2.2 Private Stays Private

**Question 4.**

```text
Property 'name' is private and only accessible within class 'Student'. ts(2341)
```

The object contains a `name`, but `private` means only the code written inside `Student` can use it. Code written in a subclass is outside `Student`, so it cannot.

Checkpoint 2: no red underlines, and the output matches Prediction 1.

## Part 3 — Override Only What Differs

### 3.2 Why `override` Matters

**Question 5.**

```text
This member cannot have an 'override' modifier because it is not declared in the base class 'Student'. Did you mean 'describe'? ts(4117)
```

The compiler suggests `describe`.

**Prediction 3.** `fatou.describe()` prints `Fatou (G-001): 9 credits`, without the advisor, because the version of `Student` runs.

**Question 6.** `override` makes the compiler check that the method really replaces a method of the parent, so a typo in the name is an error instead of a new, unused method.

### 3.3 Specialise the Credit Limit

**Prediction 4.** The first line is `true true false` (Fatou is refused at 15 credits, over 12), and the last line is `false false`.

Checkpoint 3: the output matches.

**Question 7.** The version of `GraduateStudent`, which returns 12. `addCredits()` calls `this.getCreditLimit()`, and `this` is Fatou, a `GraduateStudent` object, so the version of her class runs.

**Question 8.** One place: `addCredits()` in `Student`. In Question 1 it was one place per copied class.

### 3.4 One List, Two Kinds of Students

**Prediction 5.** Yes. The array is typed `Student[]`, but Fatou is still a `GraduateStudent` object, so her own `describe()` runs and shows her advisor.

## Part 4 — When Inheritance Goes Wrong

**Prediction 6.** No red underlines: `add()` and `clear()` are public methods that `Course` inherits. The counts are `5` and `0`.

**Question 9.** The four lines broke both rules: the capacity (5 students in a course of 3) and no duplicates (Awa twice). The compiler did not object because `Course extends StudentList`, so `add()` and `clear()` are public methods of `Course`, and calling them is correct for the compiler. The course inherited methods that go around `enroll()`.

### 4.1 Repair It With Composition

**Question 10.**

```text
Property 'add' does not exist on type 'Course'. ts(2339)
```

**Prediction 7.** No, I think it will stop this time.

**Question 11.** With composition, `Course` does not have the methods `add()` and `clear()` at all: they belong to the `StudentList` object inside it, which is `private`. At runtime, `oop.add` is `undefined`, so calling it is a `TypeError`. A `private` field still exists in the object at runtime, but a method that the class never had cannot be called, even without the type checker.

Checkpoint 4: no red underlines, and the output is `true true true false` then `3`.

## Part 5 — Keeping the Parent's Promises

**Prediction 8.**

```text
false
true
```

**Question 12.** `AlwaysOpenCourse` is at fault. A subclass must keep the promises of its parent: when a `Course` is asked to close its registration, it closes it, and `AlwaysOpenCourse` ignores that request.

Checkpoint 5: the five lines print `false`, `true`, `false`, `true`, `false`.

**Question 13.**

1. The rules of `Course` (open, no duplicate, capacity) are written only once, in `Course`, and `LabCourse` keeps them without copying them.
2. The list of students is `private` in `Course`, so `LabCourse` cannot add to it directly anyway.

**Question 14.** `enroll()` already promised that it can return `false` when a rule refuses a student. A new rule that returns `false` more often keeps that promise, so callers are not surprised. `closeRegistration()` promised that the course is closed afterwards, and `AlwaysOpenCourse` does the opposite of that promise.

## Part 6 — Decide

| Design | Is-a? | Substitutable? | Stable? | Verdict |
|---|---|---|---|---|
| `GraduateStudent extends Student` | Yes | Yes | Yes | Good inheritance |
| `Course extends StudentList` | No | No | Yes | Bad: use composition |
| `AlwaysOpenCourse extends Course` | Yes, in words | No | Yes | Bad: it breaks a promise of `Course` |
| `LabCourse extends Course` | Yes | Yes | Yes | Good inheritance |

**Question 15.** No. It fails the stability test: Mamadou is a teaching assistant for one year only, but an object cannot change its class, so he would have to be destroyed and created again. I would use composition: `Student` has a role, for example a field that holds a `TeachingAssistantRole` while he has it.
