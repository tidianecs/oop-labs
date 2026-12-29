# Object-Oriented Programming — DAUST Fall 2026

# Lab 7 — UML, Part 3: From Sequence Diagrams to Code

In Lab 6 you read and drew sequence diagrams. Now you connect them to running code. A phone wallet app lets people send money to each other, pay their bills, and cash out at a neighbourhood agent. You will work through its sequence diagrams **one idea at a time**: first turn a diagram into code, then watch what goes wrong when the diagram leaves something out or the code changes the order. After that you draw a diagram from existing code, and finally you design a scenario yourself, drawing it before you write the code.

Parts A and B are done in the session. Part C is homework, due with the deliverables.

Working method:

1. **One step at a time.** Each step ends with a **Checkpoint**. Do not start the next step until the checkpoint passes.
2. **Predict before you run.** Write each **Prediction** in `ANSWERS.md` before you execute the code.
3. **Type the code yourself**, except where the step says you may copy.

## Setup

Create a folder `oop-lab7` and open it in VS Code. Add the same `tsconfig.json` as in Lab 5:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "strict": true,
    "moduleDetection": "force",
    "noEmit": true
  }
}
```

Create `ANSWERS.md`. Predictions, answers and diagrams go there, under a heading for each step, such as `## Step 4`.

Diagrams are Mermaid blocks (` ```mermaid ` … ` ``` `), previewed with `Ctrl+Shift+V`. The sequence-diagram syntax is in section 3 of [`UML_Mermaid_Cheat_Sheet.md`](UML_Mermaid_Cheat_Sheet.md). Two rules for this lab:

- Name every object participant `objectName: ClassName`, for example `participant S as service: TransferService`.
- Start a created object's lifeline at its creation message with `create participant`, as UML requires.

Remember that UML is the standard and Mermaid only the drawing tool: in an exam you may have to draw the same diagram by hand.

---

# Part A — From Diagram to Code

All of Part A and Part B goes in one file, `transfer.ts`. Keep the classes at the top and the test lines at the bottom.

**Copy** this starter code into `transfer.ts`:

```typescript
class Wallet {
  private owner: string;
  private balance: number;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }

  getOwner(): string {
    return this.owner;
  }

  getBalance(): number {
    return this.balance;
  }

  withdraw(amount: number): boolean {
    if (amount <= 0 || amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  deposit(amount: number): boolean {
    if (amount <= 0) return false;
    this.balance += amount;
    return true;
  }
}

class Transfer {
  private from: Wallet;
  private to: Wallet;
  private amount: number;

  constructor(from: Wallet, to: Wallet, amount: number) {
    this.from = from;
    this.to = to;
    this.amount = amount;
  }

  describe(): string {
    return `${this.from.getOwner()} → ${this.to.getOwner()}: ${this.amount} FCFA`;
  }
}
```

---

## Step 1 — Read the Diagram

Awa sends 5,000 FCFA to Moussa. The design team drew the scenario:

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: true
    S->>To: deposit(5000)
    To-->>S: true
    create participant T as transfer: Transfer
    S->>T: new Transfer(from, to, 5000)
    S-->>User: transfer
```

**Question 1.** In `ANSWERS.md`, under `## Step 1`, answer from the diagram alone:

- (a) Which participant is **not** an object in the program? What is it?
- (b) Give the numbers of all the return messages.
- (c) Which methods must the class `Wallet` have for this scenario to work? Which message numbers tell you?
- (d) Why does the `transfer` box sit lower than the other boxes?
- (e) The design gives this scenario to a `TransferService` rather than to a method of `Wallet` such as `awa.sendTo(moussa, 5000)`. Give one reason for that choice.

**Checkpoint 1** — five answers; (b) and (c) quote message numbers.

---

## Step 2 — The Messages Become Code

**Task.** Add a class `TransferService` to `transfer.ts`, below `Transfer`. Its method `transfer(from: Wallet, to: Wallet, amount: number): Transfer` sends the messages of the Step 1 diagram, **in the same order**. For now, ignore the values that `withdraw` and `deposit` return. Then add at the bottom:

```typescript
const awa = new Wallet("Awa", 20000);
const moussa = new Wallet("Moussa", 3000);
const service = new TransferService();

const t1 = service.transfer(awa, moussa, 5000);
console.log(t1.describe());
console.log(awa.getBalance(), moussa.getBalance());
```

**Checkpoint 2** — no red underlines, and `node transfer.ts` prints:

```text
Awa → Moussa: 5000 FCFA
15000 8000
```

---

## Step 3 — What the Diagram Left Out

Moussa now tries to send 50,000 FCFA to Awa. He only has 8,000. Add at the bottom:

```typescript
const t2 = service.transfer(moussa, awa, 50000);
console.log(t2.describe());
console.log(awa.getBalance(), moussa.getBalance());
```

**Prediction 1.** Write down the two new output lines, then run.

**Question 2.**

- (a) Where did Awa's extra money come from?
- (b) The Step 1 diagram shows one scenario only. Which scenario is missing, and which message's return value would decide between the two?

**Checkpoint 3** — your prediction, the real output, and two answers.

---

## Step 4 — Add the Alternative Path

**Diagram.** Under `## Step 4`, copy the Step 1 diagram and add an `alt` fragment for the case where the withdrawal is refused:

- Change the return of `withdraw` from `true` to `accepted?`: the diagram now covers both answers.
- Each branch has a guard. The success branch holds the rest of the scenario; the refused branch returns `undefined` to the user.
- Keep `autonumber`.

**Task.** Make the code follow your new diagram:

1. Change the return type of `transfer` to `Transfer | undefined`.
2. Add an `if` that matches your `alt`: when `withdraw` returns `false`, return `undefined` and send no other message.

Two lines in your test code are now underlined in red.

**Question 3.** Copy the error message. Why does the change from Step 4 cause it?

Fix both lines by writing `t1?.describe()` and `t2?.describe()`.

**Checkpoint 4** — no red underlines, and the output is:

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
15000 8000
```

---

## Step 5 — The Order Is Part of the Design

A teammate rewrites `transfer` as follows. It sends the same two messages, checks both results, and has no red underlines:

```typescript
  transfer(from: Wallet, to: Wallet, amount: number): Transfer | undefined {
    const received = to.deposit(amount);
    const sent = from.withdraw(amount);
    if (!received || !sent) {
      return undefined;
    }
    return new Transfer(from, to, amount);
  }
```

**Prediction 2.** If this version replaced yours, what would the four lines of Checkpoint 4 become? Write them down. Then check: paste it in place of your method, run, and **put your own method back**.

**Question 4.** Write the order of messages that this version sends, as a numbered list. Compare it with your Step 4 diagram: which message moved, and which problem from Step 3 does that bring back?

**Checkpoint 5** — your own method is back in `transfer.ts`, and the output again matches Checkpoint 4.

---

# Part B — From Code to Diagram

Now the code exists, and you draw the diagram. In Part B you may **copy** the code.

---

## Step 6 — A Loop with a Condition

Fatou pays all her monthly bills at once. Copy these two classes into `transfer.ts`, above the test lines:

```typescript
class Bill {
  private label: string;
  private amount: number;
  private paid: boolean = false;

  constructor(label: string, amount: number) {
    this.label = label;
    this.amount = amount;
  }

  getLabel(): string {
    return this.label;
  }

  getAmount(): number {
    return this.amount;
  }

  isPaid(): boolean {
    return this.paid;
  }

  markPaid(): void {
    this.paid = true;
  }
}

class BillPayer {
  payAll(wallet: Wallet, bills: Bill[]): number {
    let count = 0;
    for (const bill of bills) {
      if (wallet.withdraw(bill.getAmount())) {
        bill.markPaid();
        count++;
      }
    }
    return count;
  }
}
```

And at the bottom:

```typescript
const fatou = new Wallet("Fatou", 10000);
const bills = [new Bill("Water", 4000), new Bill("Electricity", 9000), new Bill("Internet", 5000)];
const payer = new BillPayer();
console.log(payer.payAll(fatou, bills), fatou.getBalance());
for (const bill of bills) console.log(bill.getLabel(), bill.isPaid());
```

**Prediction 3.** Write down the four new output lines, then run.

**Diagram.** Under `## Step 6`, draw the sequence diagram of the call `payer.payAll(fatou, bills)`:

- The caller is your test code: draw it as an actor named `User`.
- The participants are `payer: BillPayer`, `wallet: Wallet` and `bill: Bill`. One `bill` lifeline stands for the bill of the current turn of the loop.
- Use one fragment for the `for` and one for the `if`, each with a guard.
- End with the return of `payAll` to the user.

**Question 5.**

- (a) For the `if`, did you use `alt` or `opt`? Why?
- (b) Did you draw a return arrow for `markPaid()`? Why or why not?

**Checkpoint 6** — the output is `2 1000`, then `Water true`, `Electricity false`, `Internet true`. Your diagram has the `if` fragment **inside** the `loop` fragment.

---

## Step 7 — Check the Class Diagram

Every message in a sequence diagram must be an operation of the receiver's class.

**Question 6.** Under `## Step 7`, write a table with one row per message in your Step 4 and Step 6 diagrams. Leave out the returns and the first message of each diagram.

| Diagram | Message | Receiver's class | Method in `transfer.ts`, with its return type |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | `Wallet` | `withdraw(amount: number): boolean` |

**Diagram.** Below the table, draw the class diagram of the five classes in `transfer.ts`. Show only the operations that appear in your table, and every relationship the code justifies: the dependencies of `TransferService` and `BillPayer`, and the two associations that leave `Transfer`, labelled `from` and `to`.

**Checkpoint 7** — every row of the table matches an operation in a class box; the class diagram has four dependency arrows and two associations.

---

# Part C — Your Turn: Cash-Out at an Agent (Homework)

Customers can turn wallet money into cash at an agent's kiosk. This time **you** draw the design first, then write code that follows it.

The service `CashOutService.cashOut(customer: Wallet, agent: Agent, amount: number): Receipt | undefined` must do this:

- If the agent is closed, it refuses, and nothing else happens.
- It asks a `FeePolicy` for the fee: 1% of the amount, rounded up, and at least 100 FCFA.
- The customer's wallet pays the amount **plus** the fee. If the wallet refuses, the cash-out is refused, and the agent gets nothing.
- The agent receives the amount in its float (the cash it holds on behalf of the cooperative).
- A `Receipt` is created and returned.
- For an amount of 100,000 FCFA or more, the service sends an SMS alert to the customer through a `Notifier`. It does not wait for the SMS to be delivered.

---

## Step 8 — Draw First

**Diagram.** Under `## Part C — working diagram`, draw the sequence diagram of `cashOut`, covering **every** path in the requirements:

- Participants: `User` (actor), `service: CashOutService`, `agent: Agent`, `fees: FeePolicy`, `customer: Wallet`, `notifier: Notifier` and `receipt: Receipt`. Choose your own method names; you will use them in the code.
- One fragment per condition in the requirements, each with a guard.
- The alert is a message the service does not wait for. Use the asynchronous arrow.

When it renders, copy the whole block under a new heading `## Part C — first draft`. Do not edit that copy again.

**Checkpoint 8** — your diagram creates the receipt only on the path where every check passed, and uses exactly one asynchronous arrow.

---

## Step 9 — Code That Follows the Diagram

**Task.** Create `cashout.ts`. Copy `Wallet` from `transfer.ts`, then write the classes your diagram needs, using the method names from your diagram. Keep these constructors:

- `Agent(name: string, open: boolean)`: the float starts at 0. Add `getFloat(): number`.
- `Receipt(customer: Wallet, agent: Agent, amount: number, fee: number)`, with `describe()` returning, for example, `Awa cashed out 20000 FCFA at Kiosk Médina, fee 200 FCFA`.
- `CashOutService(fees: FeePolicy, notifier: Notifier)`: the service keeps both objects in private fields.
- The `Notifier` prints the SMS with `console.log`, in the form `SMS to Awa: cash-out of 150000 FCFA`.

`cashOut` must send its messages in the order of your diagram. Add at the bottom:

```typescript
const awa = new Wallet("Awa", 200000);
const kiosk = new Agent("Kiosk Médina", true);
const closed = new Agent("Kiosk Plateau", false);
const service = new CashOutService(new FeePolicy(), new Notifier());

console.log(service.cashOut(awa, kiosk, 20000)?.describe());
console.log(service.cashOut(awa, closed, 5000)?.describe());
console.log(service.cashOut(awa, kiosk, 150000)?.describe());
console.log(service.cashOut(awa, kiosk, 50000)?.describe());
console.log(awa.getBalance(), kiosk.getFloat());
```

**Checkpoint 9** — no red underlines, and the output is:

```text
Awa cashed out 20000 FCFA at Kiosk Médina, fee 200 FCFA
undefined
SMS to Awa: cash-out of 150000 FCFA
Awa cashed out 150000 FCFA at Kiosk Médina, fee 1500 FCFA
undefined
28300 170000
```

---

## Step 10 — Review the Design

Correct your working diagram so that it matches your code exactly, and rename its heading to `## Part C — final`.

**Question 7.**

- (a) Compare your first draft with your final diagram. Name two things you changed while writing the code, and why. If you changed nothing, say what you checked.
- (b) Draw the class diagram of `cashout.ts`, with the operations from your sequence diagram. `CashOutService` keeps two objects and only uses others: make the difference visible with the right lines.
- (c) The fourth test line is refused. Using your final diagram, name the last message sent before the refusal, and its return value.

**Checkpoint 10** — every message in your final sequence diagram is an operation in your class diagram.

---

## Deliverables

Push to your repository:

```text
oop-lab7/
├── tsconfig.json
├── transfer.ts     Parts A and B
├── cashout.ts      Part C
└── ANSWERS.md      Predictions, answers, tables and diagrams
```

Each `.ts` file must run with `node` and show no red underlines. Open `ANSWERS.md` on GitHub and check that every Mermaid diagram renders: a diagram that shows **Syntax error** counts as missing.

---

## Summary

| Step | Concept |
|---|---|
| 1 | Reading participants, messages, returns and object creation |
| 2 | Each message becomes a call, in the same order |
| 3–4 | A missing path; `alt` becomes `if / else` |
| 5 | The order of messages is part of the design |
| 6 | `loop` and `opt` drawn from code |
| 7 | Checking the class diagram with a sequence diagram |
| 8–10 | Designing a scenario before coding it |
