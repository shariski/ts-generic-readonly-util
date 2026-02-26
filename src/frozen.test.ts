import { FrozenObject } from "./frozen";

// Test 1: object type as the input of the generic
type User = {
	name: string,
	child: {
		name: string,
		age: number
	}
}

const user: User = {
	name: "Regi",
	child: {
		name: "Haru",
		age: 2
	}
}

const userNew: User = {
	name: "Windah",
	child: {
		name: "Rudi",
		age: 3
	}
}

let u: FrozenObject<User> = user

// Positive case
// Readonly restricts property mutation, but does not prevent reassignment of the variable itself.
// It only prohibits reassignment of readonly properties.
u = userNew

// Should compile. Even though the object is viewed as deeply readonly,
// it remains assignable to User due to structural typing.
declare function updateUser(u: User): void
updateUser(u)
// This works because FrozenObject<User> preserves the same structure as User.

// This compiles because FrozenObject<User> is structurally compatible with User.
// Readonly only restricts mutation through that specific reference.
// Different reference can have different permissions.
function modifyUser(u: User) {
	u.name = "Samir"
}
modifyUser(u)

// Negative case
// It should show compile error because the field is readonly type.
// @ts-expect-error
u.name = "Windah"

// Test 2: array type as the input of the generic
type Admin = string[]

const admin: Admin = ["Fikri", "Cintya", "Daus"]
const adminNew: Admin = ["Birul"]

let a: FrozenObject<Admin> = admin

// Positive case
// Reassigning new value as a whole is allowed.
a = adminNew

// Negative case
// Reassigning an element even with same type is not allowed for readonly element.
// @ts-expect-error
a[1] = "Hikari"
// Reassigning an element with different type.
// @ts-expect-error
a[2] = { name: "Taro" }

// Test 3: built in function as the input of the generic
const date: Date = new Date
const newDate: Date = new Date(1772123650)

let dt: FrozenObject<Date> = date

// Positive case
// Reassigning Date type as a whole to the variable is allowed.
dt = newDate

// Negative case
// Modification for readonly property is prohibited.
// @ts-expect-error
dt.setUTCHours = "10"

// Test 4: primitive type as the input of the generic
const primString: string = "Husna"
const newString: string = "Hakim"
let ps: FrozenObject<string> = primString

// Positive case
ps = newString
ps = "Hilda"
