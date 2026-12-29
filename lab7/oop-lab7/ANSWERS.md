# Lab 7 — Answers

# Part A — From Diagram to Code

## Step 1

**Question 1.**

- (a) `User` is not an object in the program. It is an actor: the person (or the code) that starts the scenario from outside.
- (b) The returns are messages 3, 5 and 7.
- (c) `Wallet` must have `withdraw(amount)` (message 2) and `deposit(amount)` (message 4).
- (d) The `transfer` object does not exist at the start of the scenario: it is created by message 6, so its lifeline starts there.
- (e) A transfer involves two wallets and creates a `Transfer` record. Putting it in a service keeps each `Wallet` simple and responsible only for its own balance, and the steps of the transfer (withdraw, then deposit, then record) are in one place.

## Step 2

The output is:

```text
Awa → Moussa: 5000 FCFA
15000 8000
```

## Step 3

**Prediction 1.**

```text
Moussa → Awa: 50000 FCFA
65000 8000
```

The run gives the same output.

**Question 2.**

- (a) From nowhere. `withdraw(50000)` refused and took nothing from Moussa, but the service did not check it and still called `deposit(50000)` on Awa's wallet, so 50,000 FCFA were created out of nothing.
- (b) The missing scenario is the one where the withdrawal is refused. The return value of `withdraw` (message 3) decides between the two.

## Step 4

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant S as service: TransferService
    participant From as from: Wallet
    participant To as to: Wallet
    User->>S: transfer(from, to, 5000)
    S->>From: withdraw(5000)
    From-->>S: accepted?
    alt withdrawal accepted
        S->>To: deposit(5000)
        To-->>S: true
        create participant T as transfer: Transfer
        S->>T: new Transfer(from, to, 5000)
        S-->>User: transfer
    else withdrawal refused
        S-->>User: undefined
    end
```

**Question 3.**

```text
't1' is possibly 'undefined'. ts(18048)
```

The same error appears for `t2`. `transfer` can now return `undefined`, so the compiler refuses `t1.describe()`: calling a method on `undefined` would crash. `t1?.describe()` calls `describe()` only when `t1` is a `Transfer`.

The output matches Checkpoint 4.

## Step 5

**Prediction 2.**

```text
Awa → Moussa: 5000 FCFA
15000 8000
undefined
65000 8000
```

The run gives the same output. My own method is back in `transfer.ts`.

**Question 4.** This version sends:

1. `deposit(amount)` to `to`
2. `withdraw(amount)` to `from`
3. `new Transfer(from, to, amount)` (only when both succeed)

`deposit` moved before `withdraw`. Awa receives the money before the service knows whether Moussa can pay, so when the withdrawal is refused, Awa keeps the 50,000 FCFA: the problem of Step 3 comes back, even though the method returns `undefined`.

# Part B — From Code to Diagram

## Step 6

**Prediction 3.**

```text
2 1000
Water true
Electricity false
Internet true
```

The run gives the same output.

```mermaid
sequenceDiagram
    actor User
    participant P as payer: BillPayer
    participant W as wallet: Wallet
    participant B as bill: Bill
    User->>P: payAll(fatou, bills)
    loop for each bill
        P->>B: getAmount()
        B-->>P: amount
        P->>W: withdraw(amount)
        W-->>P: accepted?
        opt withdrawal accepted
            P->>B: markPaid()
        end
    end
    P-->>User: count
```

**Question 5.**

- (a) `opt`, because the `if` has no `else`: when the withdrawal is refused, nothing happens.
- (b) No. `markPaid()` returns `void`, so there is no value for `payAll` to use.

## Step 7

**Question 6.**

| Diagram | Message | Receiver's class | Method in `transfer.ts`, with its return type |
|---|---|---|---|
| Step 4 | `withdraw(5000)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 4 | `deposit(5000)` | `Wallet` | `deposit(amount: number): boolean` |
| Step 4 | `new Transfer(from, to, 5000)` | `Transfer` | `constructor(from: Wallet, to: Wallet, amount: number)` |
| Step 6 | `getAmount()` | `Bill` | `getAmount(): number` |
| Step 6 | `withdraw(amount)` | `Wallet` | `withdraw(amount: number): boolean` |
| Step 6 | `markPaid()` | `Bill` | `markPaid(): void` |

```mermaid
classDiagram
    direction LR
    class Wallet {
        +withdraw(amount: number) boolean
        +deposit(amount: number) boolean
    }
    class Transfer {
        +Transfer(from: Wallet, to: Wallet, amount: number)
    }
    class TransferService
    class Bill {
        +getAmount() number
        +markPaid() void
    }
    class BillPayer
    TransferService ..> Wallet : uses
    TransferService ..> Transfer : creates
    BillPayer ..> Wallet : uses
    BillPayer ..> Bill : uses
    Transfer "0..*" --> "1" Wallet : from
    Transfer "0..*" --> "1" Wallet : to
```

# Part C — Cash-Out at an Agent

## Part C — first draft

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    break agent is closed
        S-->>User: undefined
    end
    S->>F: feeFor(amount)
    F-->>S: fee
    S->>C: withdraw(amount + fee)
    C-->>S: accepted?
    break wallet refused
        S-->>User: undefined
    end
    S->>A: receive(amount)
    create participant R as receipt: Receipt
    S->>R: new Receipt(customer, agent, amount, fee)
    opt amount is 100000 or more
        S-)N: sendAlert(customer, amount)
    end
    S-->>User: receipt
```

## Part C — final

```mermaid
sequenceDiagram
    actor User
    participant S as service: CashOutService
    participant A as agent: Agent
    participant F as fees: FeePolicy
    participant C as customer: Wallet
    participant N as notifier: Notifier
    User->>S: cashOut(customer, agent, amount)
    S->>A: isOpen()
    A-->>S: open?
    break agent is closed
        S-->>User: undefined
    end
    S->>F: feeFor(amount)
    F-->>S: fee
    S->>C: withdraw(amount + fee)
    C-->>S: accepted?
    break wallet refused
        S-->>User: undefined
    end
    S->>A: receive(amount)
    create participant R as receipt: Receipt
    S->>R: new Receipt(customer, agent, amount, fee)
    opt amount is 100000 or more
        S-)N: sendAlert(customer, amount)
    end
    S-->>User: receipt
```

The output of `cashout.ts` matches Checkpoint 9.

**Question 7.**

- (a) I changed nothing between the first draft and the final diagram. I checked that every message is a method of `cashout.ts` with the same name (`isOpen`, `feeFor`, `withdraw`, `receive`, the `Receipt` constructor, `sendAlert`), that the messages are sent in the same order as in `cashOut`, that each `break` matches an early `return undefined`, that the `opt` matches the `if` with no `else`, and that the receipt is created only after every check passed.
- (b) The class diagram:

```mermaid
classDiagram
    direction LR
    class CashOutService {
        -fees: FeePolicy
        -notifier: Notifier
        +cashOut(customer: Wallet, agent: Agent, amount: number) Receipt | undefined
    }
    class Agent {
        +isOpen() boolean
        +receive(amount: number) void
    }
    class FeePolicy {
        +feeFor(amount: number) number
    }
    class Wallet {
        +withdraw(amount: number) boolean
    }
    class Notifier {
        +sendAlert(customer: Wallet, amount: number) void
    }
    class Receipt {
        +Receipt(customer: Wallet, agent: Agent, amount: number, fee: number)
    }
    CashOutService "0..*" --> "1" FeePolicy : fees
    CashOutService "0..*" --> "1" Notifier : notifier
    CashOutService ..> Agent : uses
    CashOutService ..> Wallet : uses
    CashOutService ..> Receipt : creates
```

`CashOutService` keeps a `FeePolicy` and a `Notifier` in private fields: these are associations (solid lines). It only receives the agent and the wallet as parameters and creates the receipt without keeping it: these are dependencies (dashed lines).

- (c) The last message before the refusal is `withdraw(amount + fee)`, that is `withdraw(50500)` to `customer`, and it returns `false`: Awa has only 28,300 FCFA left.
