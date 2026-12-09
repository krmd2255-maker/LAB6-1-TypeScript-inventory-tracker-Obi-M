"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const DigitalProduct_1 = require("./models/DigitalProduct");
const taxCalculator_1 = require("./utils/taxCalculator");
const productSorter_1 = require("./utils/productSorter");
const bulkDiscount_1 = require("./utils/bulkDiscount");
//  CREATE PRODUCTS
const laptop = new PhysicalProduct_1.PhysicalProduct("P001", "Laptop", 1000, 2.5);
const headphones = new PhysicalProduct_1.PhysicalProduct("P002", "Wireless Headphones", 200, 0.4);
const ebook = new DigitalProduct_1.DigitalProduct("D001", "TypeScript Programming E-book", 50, 25);
const software = new DigitalProduct_1.DigitalProduct("D002", "Software License", 120, 150);
//  CREATE INVENTORY ARRAY
const inventory = [laptop, headphones, ebook, software];
//  DISPLAY ORIGINAL INVENTORY
console.log("\n========== ORIGINAL INVENTORY ==========");
for (const product of inventory) {
    console.log("--------------------------------");
    console.log(product.displayDetails());
    const finalPrice = (0, taxCalculator_1.calculateTax)(product);
    console.log(`Final Price: $${finalPrice.toFixed(2)}`);
}
// SORT PRODUCTS BY PRICE
console.log("\n========== PRODUCTS SORTED BY PRICE ==========");
const sortedByPrice = (0, productSorter_1.sortByPrice)(inventory);
for (const product of sortedByPrice) {
    console.log(`${product.name}: $${product.price.toFixed(2)}`);
}
//  SORT PRODUCTS BY NAME
console.log("\n========== PRODUCTS SORTED BY NAME ==========");
const sortedByName = (0, productSorter_1.sortByName)(inventory);
for (const product of sortedByName) {
    console.log(`${product.name}: $${product.price.toFixed(2)}`);
}
// CALCULATE BULK DISCOUNT
console.log("\n========== BULK DISCOUNT ==========");
const quantity = 10;
const bulkTotal = (0, bulkDiscount_1.calculateBulkDiscount)(laptop, quantity);
console.log(`Product: ${laptop.name}`);
console.log(`Original Unit Price: $${laptop.price.toFixed(2)}`);
console.log(`Quantity: ${quantity}`);
console.log(`Discounted Total: $${bulkTotal.toFixed(2)}`);
//  TEST INDIVIDUAL PRODUCT DISCOUNTS
console.log("\n========== INDIVIDUAL DISCOUNT TESTS ==========");
console.log(`Laptop with 10% discount: $${laptop.applyDiscount(10).toFixed(2)}`);
console.log(`Laptop with 5% discount: $${laptop.applyDiscount(5).toFixed(2)}`);
console.log(`Laptop with no discount: $${laptop.applyDiscount(0).toFixed(2)}`);
// TEST INVALID DISCOUNT PERCENTAGES
console.log("\n========== INVALID DISCOUNT TEST ==========");
try {
    laptop.applyDiscount(150);
}
catch (error) {
    console.log("Error:", error.message);
}
//  VERIFY ORIGINAL INVENTORY ORDER
console.log("\n========== ORIGINAL INVENTORY AFTER SORTING ==========");
for (const product of inventory) {
    console.log(product.name);
}
//  TEST BULK DISCOUNT LEVELS
console.log("\n========== BULK DISCOUNT LEVEL TESTS ==========");
const quantities = [2, 5, 8, 10, 12];
for (const quantity of quantities) {
    const total = (0, bulkDiscount_1.calculateBulkDiscount)(laptop, quantity);
    console.log(`Quantity: ${quantity} | Total: $${total.toFixed(2)}`);
}
