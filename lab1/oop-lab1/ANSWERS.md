# Lab 1 — Answers

## Part 0

`node hello.ts` prints `Lab 1`.

## Part 1

Checkpoint 1: the output is `[ 'Awa', 'Mamadou' ]`.

**Question 1.** No. The program has one course, one list and two small functions, so a class would add structure that the program does not need yet.

## Part 2

Checkpoint 2a: both courses print correctly.

### 2.1 The Forgotten Push

**Prediction 1.** An error during execution: course 2 has a name but no list of students, so `enroll(2, ...)` will read something that does not exist.

**Question 2.** The program crashed while running, on the first line of `enroll`:

```text
TypeError: Cannot read properties of undefined (reading 'length')
```

`enrolledStudents[2]` is `undefined` because nobody pushed a list for course 2. Nothing warned me before the program ran: the editor showed no error.

### 2.2 Silent Corruption

**Prediction 2.** `enroll(0, "Ibrahima")` does nothing and shows no error. The check `0 >= -100` is true, so the function returns before adding the student.

Result: no error, no crash, and no student can be enrolled in course 0 anymore.

**Question 3.** I would have to search the whole codebase for every place that writes into `capacities`, because any function in any file can change it. With ten developers and 100,000 lines, that is a long search with no clue of where to start, since the program never fails at the line that caused the damage.

Checkpoint 2b: after removing the line, the output is healthy again.

## Part 3

**Question 4.** They break the capacity invariant: a course never has more students than its capacity. Neither function checks the capacity before pushing.

### 3.1 The New Requirement

| Function | Edited? | Are you certain it needed (or did not need) the check? |
|---|---|---|
| `addCourse` | Yes | Yes: it must push `true` into the new array, or the arrays go out of sync again. |
| `enroll` | Yes | Yes: it is the normal way to join a course. |
| `importEnrollment` | Yes | Not fully: an import could be an admin action that should ignore the closing. I chose to refuse it. |
| `transferStudent` | Yes | Not fully: the requirement does not say if a transfer counts as registration. I chose to refuse a transfer into a closed course. |
| `withdraw` | No | Fairly sure: leaving a course is not registering. |
| `printCourse` | No | Yes: it only prints. |

I also added a new function, `closeRegistration(courseIndex)`.

**Question 5.** 4 functions edited (`addCourse`, `enroll`, `importEnrollment`, `transferStudent`), plus the new `closeRegistration`.

**Question 6.** I decided that a transfer into a closed course is refused. This decision is only written in a comment above `transferStudent`. Nothing else records it: the next developer has to find that comment, and another developer could decide the opposite in another function.

Checkpoint 3: after `closeRegistration(0)`, Ousmane does not appear in course 0.

## Part 4

Checkpoint for Step 1: `30 30`.

**Prediction 3.** No. `oop` and `databases` are two different objects, and each one has its own `enrolledStudents` array, so enrolling into `oop` only changes the array of `oop`.

The run confirms it: `[ 'Awa', 'Mamadou' ]` and `[ 'Fatou' ]`.

Step 4: `oop.enroll("Awa")` prints `false`.

Step 5: `oop.enroll("Ousmane")` prints `false` after `closeRegistration()`.

**Question 7.** 1 method edited (`enroll`), plus the new `closeRegistration()` method and one new field. In the procedural version I edited 4 functions, because every function could touch the arrays; in the class, every enrollment goes through `enroll()`, so the rule is written in one place.

Step 6: `oop.withdraw("Mamadou")` prints `true`, then `false`.

Checkpoint 4: all six steps run as expected.

## Part 5

`oop.capacity = -100;` runs with no error.

**Question 8.** Encapsulation is missing: the fields are public, so outside code can change them directly and go around the rules in `enroll()`. The fields should be `private`, so that only the class's own methods can change them.
