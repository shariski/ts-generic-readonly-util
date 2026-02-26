// This generic type uses recursion.
// It accepts any type T and transforms each property (or array element) into a readonly version.
// The recursion stops when the type is no longer an object (i.e., when it reaches a primitive type).
// In TypeScript, all non-primitive values are considered objects,
// so the structure is traversed recursively until it reaches primitive "leaf" values.
export type FrozenObject<T> =
	T extends object
	? { readonly [K in keyof T]: FrozenObject<T[K]> }
	: T;
