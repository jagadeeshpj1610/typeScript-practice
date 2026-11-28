
interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
}

const products: Product[] = [
    { id: 1, name: "pineapple", price: 100 },
    { id: 2, name: "coconut", price: 300, description : "it is used for mainly for devotion and cooking" },
    {id : 3, name: "mango", price:50, description : "used for cool drinks"}
]

const totalAmount = products.reduce((total, product) => total + product.price, 0);

console.log(totalAmount);
console.log(products)