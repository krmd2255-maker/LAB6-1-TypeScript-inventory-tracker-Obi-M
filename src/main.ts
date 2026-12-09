



import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";

import { calculateTax } from "./utils/taxCalculator";
import { sortByPrice, sortByName } from "./utils/productSorter";
import { calculateBulkDiscount } from "./utils/bulkDiscount";


//  CREATE PRODUCTS


const laptop = new PhysicalProduct(
    "P001",
    "Laptop",
    1000,
    2.5
);

const headphones = new PhysicalProduct(
    "P002",
    "Wireless Headphones",
    200,
    0.4
);

const ebook = new DigitalProduct(
    "D001",
    "TypeScript Programming E-book",
    50,
    25
);

const software = new DigitalProduct(
    "D002",
    "Software License",
    120,
    150
);


//  CREATE INVENTORY ARRAY


const inventory = [laptop, headphones, ebook, software];




//  DISPLAY ORIGINAL INVENTORY


console.log("\n========== ORIGINAL INVENTORY ==========");

for (const product of inventory) {

    console.log("--------------------------------");

    console.log(product.displayDetails());

    const finalPrice = calculateTax(product);

    console.log(`Final Price: $${finalPrice.toFixed(2)}`);
}



// SORT PRODUCTS BY PRICE


console.log("\n========== PRODUCTS SORTED BY PRICE ==========");

const sortedByPrice = sortByPrice(inventory);

for (const product of sortedByPrice) {

    console.log(
        `${product.name}: $${product.price.toFixed(2)}`
    );

}


//  SORT PRODUCTS BY NAME


console.log("\n========== PRODUCTS SORTED BY NAME ==========");

const sortedByName = sortByName(inventory);

for (const product of sortedByName) {

    console.log(
        `${product.name}: $${product.price.toFixed(2)}`
    );

}


// CALCULATE BULK DISCOUNT


console.log("\n========== BULK DISCOUNT ==========");

const quantity = 10;

const bulkTotal = calculateBulkDiscount(laptop, quantity);

console.log(`Product: ${laptop.name}`);
console.log(`Original Unit Price: $${laptop.price.toFixed(2)}`);
console.log(`Quantity: ${quantity}`);
console.log(`Discounted Total: $${bulkTotal.toFixed(2)}`);


//  TEST INDIVIDUAL PRODUCT DISCOUNTS


console.log("\n========== INDIVIDUAL DISCOUNT TESTS ==========");

console.log(
    `Laptop with 10% discount: $${laptop.applyDiscount(10).toFixed(2)}`
);

console.log(
    `Laptop with 5% discount: $${laptop.applyDiscount(5).toFixed(2)}`
);

console.log(
    `Laptop with no discount: $${laptop.applyDiscount(0).toFixed(2)}`
);


// TEST INVALID DISCOUNT PERCENTAGES


console.log("\n========== INVALID DISCOUNT TEST ==========");

try {

    laptop.applyDiscount(150);

} catch (error) {

    console.log("Error:", (error as Error).message);

}


//  VERIFY ORIGINAL INVENTORY ORDER


console.log("\n========== ORIGINAL INVENTORY AFTER SORTING ==========");

for (const product of inventory) {

    console.log(product.name); }


//  TEST BULK DISCOUNT LEVELS


console.log("\n========== BULK DISCOUNT LEVEL TESTS ==========");

const quantities = [2, 5, 8, 10, 12];

for (const quantity of quantities) {

    const total = calculateBulkDiscount(laptop, quantity);

    console.log(
        `Quantity: ${quantity} | Total: $${total.toFixed(2)}`
    ); }






