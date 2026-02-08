let inventory = [
    {
        sku: "SKU-001",
        name: "Shoes",
        price: 40,
        stock: 10

    },

    {
        sku: "SKU-002",
        name: "Basketball",
        price: 35,
        stock: 5
    },

    {
        sku: "SKU-003",
        name: "Socks",
        price: 45,
        stock: 13
    },

    {
        sku: "SKU-004",
        name: "Jersey",
        price: 100,
        stock: 20
    }
];

console.log("--- Initial Inventory ---");
inventory.forEach(p => console.log(`${p.sku} | ${p.name} | $${p.price} | Stock: ${p.stock}`));

inventory.push({ sku: "SKU-005", name: "Team Hoddie", price: 80, stock: 20 });

const removedProduct = inventory.pop(); 
console.log(`\nRemoved Item: ${removedProduct.name}`);

inventory[0].price = 16; 
inventory[1].stock += 10;   

let orders = [
    { orderId: "ORD-101", items: [{ sku: "SKU-001", qty: 2 }, { sku: "SKU-003", qty: 5 }] },
    { orderId: "ORD-102", items: [{ sku: "SKU-004", qty: 0 }] } 
];

function processOrder(order) {
    let orderTotal = 0;

    
    for (let item of order.items) {
        const product = inventory.find(p => p.sku === item.sku);
        if (!product || product.stock < item.qty) {
            return `Order ${order.orderId} Failed: Insufficient stock for ${item.sku}.`;
        }
    }

    
    order.items.forEach(item => {
        const product = inventory.find(p => p.sku === item.sku);
        product.stock -= item.qty;
        orderTotal += product.price * item.qty;
    });

    return `Order ${order.orderId} Processed! Total: $${orderTotal.toFixed(2)}`;
}

console.log("\n--- Processing Orders ---");
orders.forEach(order => console.log(processOrder(order)));

const totalValue = inventory.reduce((sum, p) => sum + (p.price * p.stock), 0);
console.log(`\nTotal Inventory Value: $${totalValue.toFixed(2)}`);

const lowStockItems = inventory.filter(p => p.stock <= 5);
console.log("Low Stock Items:", lowStockItems);

const priceList = inventory.map(p => `${p.sku} — $${p.price}`);
console.log("Price List:", priceList);