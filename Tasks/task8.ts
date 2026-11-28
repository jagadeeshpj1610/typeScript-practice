//special types

let flexibleValue: any;
console.log(flexibleValue = "hello");
console.log(flexibleValue = 90);
console.log(flexibleValue = true);



const processValue = (para: unknown): void => {
    if (typeof para === "string") {
        console.log(para.toUpperCase());
    } else if (typeof para === "number") {
        console.log(para * para);
    } else {
        console.log("Unsupported type");

    }
}

processValue("dc dcbhdbc,hr")
processValue(100)
processValue(true)


const throwError = (message: string): never => {
    throw new Error(message);
}

try {
    throwError("This is a critical error");
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}

const logMessage = (message : string) :void => {
    console.log(message);
}

logMessage("hello i want to  go to tokyo mann"))

//any - no type checking, can assign any type of value to it, can call any method on it, can access any property on it.
//unknown - type checking is done, can assign any type of value to it, but cannot call any method on it, cannot access any property on it.
//never - function that never returns a value, it either throws an error or has an infinite loop.
//void - function that returns undefined no meaningful value
