

interface APIResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

interface User {
    id: number;
    name: string;
    email: string;
}

interface Server {
    id: number;
    name: string;
    status: string;
}

const userResponse: APIResponse<User> = {
    success :true,
    data : {id: 1, name: "max", email: "max@gmail.com"},
    message : "user fecthed successfully"
}

console.log(userResponse);


const serverResponse: APIResponse<Server> = {
    success: true,
    data: { id: 1, name: "max", status: "online" },
    message: "server fetched sucessfully"
}

console.log(serverResponse)

const usersResponse : APIResponse<User[]> = {
    success : true,
    data : [
        {id: 1, name: "max", email: "max@gmail.com"},
        {id: 2, name: "ray", email: "ray@gmail.com"},
        {id: 3, name: "kai", email: "kai@gmail.com"},
    ],
    message : "users fetched successfully"
}

console.log(usersResponse);


const createResponse = <T>( success : boolean , data : T, message : string) :APIResponse<T> => {
    return {success , data, message}
}


console.log(createResponse(true, 100, "count fetched"))
console.log(createResponse(true, "Online", "Server status fetched"));
console.log(createResponse(false, null, "Database connection failed"));
