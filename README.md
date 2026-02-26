# FrozenObject`<T>`{=html}

A recursive utility type that produces a deeply readonly structural view
of a given type `T`, while preserving assignability to `T`.

------------------------------------------------------------------------

## Implementation

``` ts
export type FrozenObject<T> =
  T extends object
    ? { readonly [K in keyof T]: FrozenObject<T[K]> }
    : T;
```

### How It Works

-   Uses a recursive mapped type.
-   If `T` is an object, each property is transformed into a readonly
    version.
-   Recursion continues until reaching primitive types.
-   Primitive types are returned as-is.

Because TypeScript uses structural typing, the resulting
`FrozenObject<T>` remains assignable to `T`, even though it restricts
mutation through its own reference.

------------------------------------------------------------------------

## Key Behavior

### Deep Readonly

Mutation at any nesting level results in a compile-time error.

``` ts
let u: FrozenObject<User> = user

// @ts-expect-error
u.name = "New Name"
```

------------------------------------------------------------------------

### Assignable to Original Type

``` ts
declare function updateUser(u: User): void

updateUser(u) // Compiles
```

Readonly restricts mutation through the `FrozenObject<T>` reference, but
does not change the structural shape of the type.

------------------------------------------------------------------------

## Running Type Checks

Install dependencies:

    npm install

Run type checking:

    npm run test
    or
    npx tsc --noEmit

If no errors are shown, all positive and negative type tests pass
successfully.

------------------------------------------------------------------------

## Notes

-   This implementation focuses strictly on the requirements of the
    assignment.
-   It does not attempt to specially handle built-in classes (e.g.,
    `Date`) beyond structural recursion.
-   Immutability is enforced at compile time only; runtime objects are
    not frozen.

