
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
    password: string;
}

const user: User = {
    id: 1, name: "max", email: "max@gmail.com", age: 20, password: "jaga"
}

console.log(user);

type userKeys = keyof User

let key: userKeys = "name";
// key = "salary" //error
console.log(key);

type userPreview = Pick<User, "id" | "name">
const preview: userPreview = {
    id: user.id,
    name: user.name
};
console.log(preview);

type updatedUser = Partial<User>

const chnages: updatedUser = {
    age: 25
}

const newUser: User = { ...user, ...chnages }

console.log(newUser);


type publicUser = Omit<User, "password">

const safeUser: publicUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    // password : user.password, //error
    age: user.age
}

console.log(safeUser);



type readOnlyUsers = Readonly<User>

const lockedUser: readOnlyUsers = { ...user }
// lockedUser.name = "pj" //error
console.log((lockedUser));

