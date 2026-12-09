"use strict";
// -----
// Product Sorter
// -----
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortByPrice = sortByPrice;
exports.sortByName = sortByName;
// ----
// Sort Product by Price (Lowest price to highest price)
// ----
function sortByPrice(products) {
    return [...products].sort((a, b) => a.price - b.price);
}
// -----
//  Sort Products by Name
// ----
function sortByName(products) {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
}
