# Lab 5 — Answers

# Part A — From Diagram to Code

## Step 1

```mermaid
classDiagram
    class Restaurant {
        -name: string
        -address: string
        +getName() string
    }
```

## Step 2

`node order.ts` prints `Awa`.

## Step 3

The output matches Checkpoint 3.

## Step 4

**Prediction 1.**

| Line | Will it be underlined in red? Which symbol in the diagrams of Steps 1 and 3 tells you? | The error message |
|---|---|---|
| (a) | Yes. `MenuItem` is marked `<<abstract>>`, so it cannot be created with `new`. | Cannot create an instance of an abstract class. ts(2511) |
| (b) | Yes. `category()` has `#` (protected), so only `MenuItem` and its subclasses can call it. | Property 'category' is protected and only accessible within class 'Dish' and its subclasses. ts(2445) |
| (c) | Yes. `name` has `-` (private) in `Customer`. | Property 'name' is private and only accessible within class 'Customer'. ts(2341) |

The three lines are deleted again.

## Step 5

**Question 1.**

- (a) Yes: `0..*`, at the `Order` end. A customer can have zero orders.
- (b) No: `1`, at the `Customer` end. An order has exactly one customer.
- (c) Yes: `0..*`, at the `OrderLine` end. One menu item can be in many order lines.
- (d) No: `1`, at the `MenuItem` end. An order line refers to exactly one menu item.

## Step 6

**Question 2.** With only a list of `MenuItem`s, there is no place for the quantity: to order two Thieboudienne, the same item would have to be put twice in the list, and the order could not say "2 × Thieboudienne" in one line.

The last output line is `5000`.

## Step 7

**Question 3.** An order owns its lines: it creates them and they mean nothing without it, while a menu item does not belong to any line: it exists on its own and many lines can refer to it.

The output matches Checkpoint 7.

## Step 8

**Question 4.**

- (a) No, the code is not wrong. The association is followed in one direction only: an `Order` keeps its `customer`, which is enough to know whose order it is. The diagram does not say that `Customer` must keep a list of its orders.
- (b) They disagree: the diagram says an order always has at least one line, but the code creates an empty order and adds lines afterwards. Neither is wrong on its own; I would change the diagram to `0..*` at the `OrderLine` end, because an order really is empty while the customer is still choosing.

# Part B — From Code to Diagram

## Part B diagram

```mermaid
classDiagram
    direction TB
    class Trackable {
        <<interface>>
        +location() string
    }
    class Courier {
        -name: string
        -position: string
        +getName() string
        +moveTo(place: string) void
        +location() string
    }
    class DeliveryBike {
        -plate: string
        -gpsFix: string
        +location() string
    }
    class DeliveryZone {
        -name: string
        -couriers: Courier[]
        +getName() string
        +addCourier(courier: Courier) void
        +removeCourier(courier: Courier) boolean
        +firstAvailable() Courier | undefined
    }
    class Dispatcher {
        +assign(orderRef: string, zone: DeliveryZone) string | undefined
    }
    Trackable <|.. Courier
    Trackable <|.. DeliveryBike
    DeliveryZone "0..*" o-- "0..*" Courier : couriers
    Dispatcher ..> DeliveryZone : uses
    Dispatcher ..> Courier : uses
```

**Multiplicities of the aggregation.** One zone can hold any number of couriers, so `0..*` at the `Courier` end. Nothing in `addCourier` stops the same courier from being added to two zones, so `0..*` at the `DeliveryZone` end too.

**Question 7.**

| Relationship | Line number in `dispatch.ts` | That line of code |
|---|---|---|
| `Courier` realizes `Trackable` | 5 | `class Courier implements Trackable {` |
| `DeliveryBike` realizes `Trackable` | 27 | `class DeliveryBike implements Trackable {` |
| `DeliveryZone` aggregates `Courier` | 43 | `private couriers: Courier[] = [];` |
| `Dispatcher` depends on `DeliveryZone` | 70 | `assign(orderRef: string, zone: DeliveryZone): string \| undefined {` |
| `Dispatcher` depends on `Courier` | 73 | ``return `${courier.getName()} takes ${orderRef} in ${zone.getName()}`;`` |

## Step 9

The output is `Plateau` then `DK-1234 at 14.67N 17.43W`.

## Step 10

**Prediction 2.**

```text
Moussa
undefined Moussa Médina
```

**Question 5.** These lines:

```typescript
plateau.removeCourier(moussa);
medina.addCourier(moussa);
```

Moussa is removed from Plateau and keeps on living, then he joins Médina. With composition, the part belongs to one whole only and lives and dies with it. Here the courier is created outside the zones (`new Courier(...)`) and moves from one zone to another, so it is aggregation.

## Step 11

**Question 6.** A field that keeps a `DeliveryZone`, for example `private zone: DeliveryZone;`. Today `assign()` only receives the zone as a parameter and keeps nothing after it returns.

The new output is `Moussa takes order #12 in Médina` then `undefined`.

# Part C — When the Diagram Stops Telling the Truth

## Step 13

**Prediction 3.**

```text
6500 5000
26500 25000
```

Fatou's order did not get a copy of the line: it got the **same** `OrderLine` object as Awa's order. When that object's quantity changes to 10, both totals change, because both orders hold it.

## Step 14

**Question 8.** "Each order line belongs to exactly one order" is now false: the first line belongs to Awa's order and to Fatou's order at the same time.

- `getLines()` hands parts **out**: it returns the real array, so outside code gets the order's own lines.
- `addExistingLine()` takes parts **in**: it accepts a line that another order already owns, instead of creating a new one.

## Step 15

The output ends with:

```text
6500 6500
true false
26500 6500
```

## Step 16

**Question 9.** The is-a test fails first: a courier is not a kind of customer. A courier delivers orders; he does not place them, and a customer is defined by the orders he places, not by having a name and a phone. Substitution fails too: `new Order(moussa)` would be accepted, which makes no sense. Two classes having the same fields is not a reason for inheritance.

Instead, I would draw `Courier` and `Customer` as two separate classes with no line between them, each with its own `name` and `phone`.

# Part D — Choose the Relationship

## Step 17

**Question 10.**

```mermaid
classDiagram
    direction LR
    PromoCalculator ..> Order : uses
    Menu "1" *-- "1..*" MenuSection : contains
    MenuSection "0..*" o-- "0..*" MenuItem : lists
    Restaurant "0..*" -- "0..*" Courier : works with
```

| # | Relationship | Reason, in one sentence |
|---|---|---|
| 1 | Dependency | `PromoCalculator` only receives an order as a parameter to compute a discount and keeps nothing. |
| 2 | Composition | The menu creates its sections, and a section means nothing outside its menu. |
| 3 | Aggregation | A section lists items that exist on their own, and the same item (Bissap) can be in several sections. |
| 4 | Association | Restaurants and couriers are independent, neither owns the other, and it is many to many. |

# Part E — Model a Bus Cooperative

## Part E — first draft

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computePrice(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driver
    Trip "0..*" --> "1" Vehicle : vehicle
    Trip "0..*" --> "1" Route : route
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

## Part E — final

```mermaid
classDiagram
    direction TB
    class Vehicle {
        <<abstract>>
        -plateNumber: string
        -seatingCapacity: number
        +insuranceExpiry() Date
    }
    class Minibus
    class Taxi {
        -farePerKm: number
    }
    class Route {
        -name: string
    }
    class Stop {
        -name: string
    }
    class Driver {
        -name: string
        -licenceNumber: string
        +insuranceExpiry() Date
    }
    class Trip {
        -date: Date
    }
    class Ticket {
        -number: string
        -price: number
    }
    class FareCalculator {
        +computePrice(route: Route, stopsTravelled: number) number
    }
    class Insurable {
        <<interface>>
        +insuranceExpiry() Date
    }
    Vehicle <|-- Minibus
    Vehicle <|-- Taxi
    Insurable <|.. Vehicle
    Insurable <|.. Driver
    Minibus "0..*" --> "1" Route : serves
    Trip "0..*" --> "1" Driver : driver
    Trip "0..*" --> "1" Vehicle : vehicle
    Trip "0..*" --> "1" Route : route
    Trip "1" *-- "0..*" Ticket : sells
    Route "0..*" o-- "1..*" Stop : ordered stops
    FareCalculator ..> Route : uses
```

**Question 11.**

| Classes | Relationship | Requirement sentence that justifies it |
|---|---|---|
| `Minibus`, `Vehicle` | Generalization | "Each vehicle is either a minibus … or a taxi" |
| `Taxi`, `Vehicle` | Generalization | "Each vehicle is either a minibus … or a taxi … There is no such thing as a plain vehicle." |
| `Vehicle`, `Insurable` | Realization | "Vehicles and drivers must both be able to report `insuranceExpiry(): Date`." |
| `Driver`, `Insurable` | Realization | "… They are not the same kind of thing." |
| `Minibus`, `Route` | Association | "a minibus (which serves one fixed route)" |
| `Trip`, `Driver` | Association | "A trip records a date, the driver, the vehicle and the route. A driver makes many trips" |
| `Trip`, `Vehicle` | Association | "A trip records … the vehicle … and so does a vehicle." |
| `Trip`, `Route` | Association | "A trip records … the route." |
| `Trip`, `Ticket` | Composition | "A ticket … belongs to exactly one trip, and means nothing without it." |
| `Route`, `Stop` | Aggregation | "A route has a name and an ordered list of stops. The same stop … is used by several routes." |
| `FareCalculator`, `Route` | Dependency | "A fare calculator computes a ticket price from a route and a number of stops travelled. It keeps nothing." |

- (a) The hardest was `Route`–`Stop`. A route "has" its stops, which first looks like composition, but the same stop, Colobane, is used by several routes, so a stop does not belong to one route and does not die with it. That made it aggregation.
- (b) I changed nothing between the first draft and the final diagram. I checked each requirement sentence against the diagram: every bold noun has a box, plate number, capacity, fare, licence number, date, ticket number and price are attributes and not classes, there is no line between `Driver` and `Vehicle`, the only filled diamond is on `Ticket`, which is not shared, and the only dependency leaves `FareCalculator`.
