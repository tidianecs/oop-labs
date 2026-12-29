# Lab 2 — Answers

## Part 0

Checkpoint 0: enrollment, the duplicate rule, `closeRegistration` and `withdraw` all work as at the end of Lab 1.

## Part 1

**Prediction 1.**

- Attempt 1 (`oop.capacity = -100`): it runs and succeeds; no student can be enrolled anymore.
- Attempt 2 (`oop.enrolledStudents.push("Intruder")`): it runs and succeeds; Intruder is in the list without going through `enroll()`.
- Attempt 3 (`oop.registrationOpen = true`): it runs and succeeds; the closed course is open again.

All three succeed: the fields are public, so outside code can change them directly.

## Part 2

**Question 1.** The message on the first line:

```text
Property 'capacity' is private and only accessible within class 'Course'. ts(2341)
```

The two other lines give the same message for `enrolledStudents` and `registrationOpen`.

## Part 3

**Prediction 2.** Yes, the program will run, and the three attempts will succeed, because `node` does not check types.

**Question 2.** `node` removes the type annotations and runs the JavaScript that is left, without checking anything. `private` is only checked by the TypeScript compiler, at compile time (in the editor). It does not exist when the program runs, so nothing stops the three lines.

## Part 4

`getEnrollmentCount()` returns a number. The print statements use it, and the file has no red underlines.

**Question 3.** `getEnrollmentCount()` returns a copy of a value: the caller can read the number but cannot change the course with it. A `getEnrolledStudents()` that returns the array gives the caller the real array of the object, so the caller could call `push("Intruder")` on it and skip every rule in `enroll()`, exactly like bypass attempt 2.

Checkpoint 4: no red underlines, and the program only uses the class's methods.

## Part 5

**Question 4.** This caller can break all the rules: it pushes into the real array itself, so it can add a student to a full course or a closed course, or add the same student twice, if it gets a check wrong or forgets one. Every new rule (prerequisites, holds, deadlines) would have to be added again in this code and in every other caller like it, and one forgotten caller is enough to break the rule.

The block is replaced with:

```typescript
course.enroll(student);
```

The class has no `getRegistrationOpen()`, `getEnrolledCount()`, `getCapacity()` or `getStudents()`, and it does not need them.

Checkpoint 5: the refactored caller runs and Khady is enrolled.

## Part 6

1. **The invariant.** A book is either borrowed or not: a borrowed book cannot be borrowed again, and a book that is not borrowed cannot be given back.
2. **The responsibility.** The book itself decides whether it can be borrowed.
3. **The state.** A `Book` owns its `title` and its `borrowed` status. Both fields are `private`.
4. **The behaviour.** `borrow()` returns `false` if the book is already borrowed; otherwise it marks it borrowed and returns `true`. `giveBack()` returns `false` for a book that is not borrowed; otherwise it marks it as not borrowed and returns `true`.
5. **The window.** `isBorrowed(): boolean`, so outside code can know if the book is available without changing it.

**Prediction 3.**

```text
true
false
true
false
```

The run gives the same output.

**Question 5.** The bypass `book.borrowed = false;` is rejected by the editor:

```text
Property 'borrowed' is private and only accessible within class 'Book'. ts(2341)
```

Checkpoint 6: `book.ts` enforces both rules, and the bypass is rejected by the type checker.
