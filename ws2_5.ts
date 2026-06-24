export {}

let inventory: [string, number, number][] = [
    ["Laptop", 999.99, 10],
    ["Smartphone", 599.99, 25],
    ["Tablet", 299.99, 15],
    ["Monitor", 199.99, 20],
    ["Keyboard", 49.99, 30]
];

for (let product of inventory) {

    console.log("Product: %s, Price: $%d, Quantity: %d", product[0], product[1], product[2]);
}