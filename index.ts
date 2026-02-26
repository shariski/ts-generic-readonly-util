// type FrozenUser = {
// 	readonly name: string
// }
//
// const frozen: FrozenUser = { name: "Alice" }
//
// type User = {
// 	name: string
// }
//
// function rename(user: User) {
// 	user.name = "Bob"
// }
//
// rename(frozen)

type Example = {
	id: string
	createdAt: Date
	tags: string[]
	compute: () => number
}

const ex: Example = {
	id: "haha",
	createdAt: new Date,
	tags: ["hehe"],
	compute: function() { return 1 }
}

console.log(typeof (ex.id))
console.log(typeof (ex.createdAt))
console.log(typeof (ex.tags))
console.log(typeof (ex.compute))

type DeepReadonly<T> = {
	readonly [K in keyof T]: T[K] extends object
	? DeepReadonly<T[K]>
	: T[K];
};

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

const u: DeepReadonly<User> = user

u.name = "Windah"
