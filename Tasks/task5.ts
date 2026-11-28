//task 5 regarding generic functions

const getFirstElement = <T>(items : T[]) :T | undefined => {
    return items[0]
}

console.log(getFirstElement([10,20,30]));
console.log(getFirstElement(["React", "Node"]))
console.log(getFirstElement([true, false]))
console.log(getFirstElement([]));