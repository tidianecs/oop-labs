# Lab 8 — Answers

## Step 1

> Students should be able to **rent a bike** and **return** it at any station. They pay from a balance in the app, which they **top up** with mobile money through our payment provider.
>
> Our technician needs to **mark a bike as repaired** once it is fixed.
>
> Staff members can do everything a student rider can, and they can also **book a cargo bike**.

## Step 2

| Candidate | Kept as | Why |
|---|---|---|
| Rider | Actor | A role outside the system. |
| Technician | Actor | A role outside the system. |
| Payment provider | Actor | An **outside system**, not a person, but still an actor. |
| The bike database | Not kept | **Part** of the system, so not an actor. |
| Rent a bike | Use case | Verb + object, and the rider gets a result. |
| Return a bike | Use case | Result: the ride ends. |
| Top up balance | Use case | Result: more money in the balance. |
| Mark bike as repaired | Use case | Result: the bike can be rented again. |
| Scan the QR code | Not kept | A **step** of *Rent a bike*, not a goal. |

## Step 3

```mermaid
usecase-beta
direction LR
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
RD -- RENT
RD -- RET
RD -- TOP
TE -- FIX
TOP -- PG
```

![Step 3](step3.png)

## Step 4

```mermaid
usecase-beta
direction LR
actor ST("Staff Member")
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  CARGO("Book a cargo bike")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
ST --|> RD
RD -- RENT
RD -- RET
RD -- TOP
ST -- CARGO
TE -- FIX
TOP -- PG
```

![Step 4](step4.png)

## Step 5

**Rent a bike** — Actor: Rider

1. The rider chooses a bike at a station.
2. The system checks that the balance covers one ride (200 FCFA).
3. The system unlocks the bike and starts the ride.

**If something goes differently:**

- **2a.** The balance is too low: the system asks the rider to top up. End.

## Step 6

### The diagram

```mermaid
usecase-beta
direction LR
actor ST("Staff Member")
actor RD("Rider")
actor TE("Technician")
systemBoundary SYS("Campus Bike Share")
  RENT("Rent a bike")
  RET("Return a bike")
  TOP("Top up balance")
  RES("Reserve a bike")
  CARGO("Book a cargo bike")
  FIX("Mark bike as repaired")
end
actor PG("Payment Provider")
actor SMS("SMS Gateway")
ST --|> RD
RD -- RENT
RD -- RET
RD -- TOP
RD -- RES
ST -- CARGO
TE -- FIX
TOP -- PG
RES -- SMS
```

![Step 6](step6.png)

The Rider takes part in *Reserve a bike*. The SMS Gateway is an outside system, not a person, so it is an actor outside the boundary, on the right, like the Payment Provider. Staff Member gets *Reserve a bike* through the generalization, so it needs no new line.

### The description

**Reserve a bike** — Actor: Rider

1. The rider chooses a free bike at a station.
2. The system keeps the bike for the rider for 10 minutes.
3. The rider rents the bike before the 10 minutes are over.

**If something goes differently:**

- **1a.** No bike is free at the station: the system tells the rider. End.
- **3a.** The 10 minutes run out: the system cancels the reservation and sends an SMS to the rider through the SMS gateway. End.

### The question

*Send SMS* is a step because the rider does not use the system to get an SMS: the system sends it during *Reserve a bike* when the reservation runs out, so it has no goal of its own for the actor.
