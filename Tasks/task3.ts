
//union types and type narrowing

const printId = (id : number | string) : void => {
    if (typeof id === "number") {
        console.log(`numeric ID : ${id}`);
    } else {
        console.log(`string ID : ${id.toUpperCase()}`);
    }
}

printId("hhhh")
printId(700)
// printId(true)