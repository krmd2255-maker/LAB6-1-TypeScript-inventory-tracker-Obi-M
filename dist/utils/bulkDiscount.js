"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateBulkDiscount = calculateBulkDiscount;
function calculateBulkDiscount(product, quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a positive whole number.");
    }
    let discountPercentage = 0;
    if (quantity >= 10) {
        discountPercentage = 10;
    }
    else if (quantity >= 5) {
        discountPercentage = 5;
    }
    const discountedUnitPrice = product.applyDiscount(discountPercentage);
    const totalPrice = discountedUnitPrice * quantity;
    return totalPrice;
}
