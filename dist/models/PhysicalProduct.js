"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicalProduct = void 0;
const Product_1 = require("./Product");
class PhysicalProduct extends Product_1.Product {
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this._weight = weight;
    }
    get formattedWeight() {
        return `${this._weight} kg`;
    }
    getPriceWithTax() {
        const taxRate = 0.10;
        return this.price + (this.price * taxRate);
    }
    displayDetails() {
        return `${super.displayDetails()}
Weight: ${this.formattedWeight}
Product Type: Physical`;
    }
    applyDiscount(discountPercentage) {
        if (discountPercentage < 0 || discountPercentage > 100) {
            throw new Error("Discount must be between 0 and 100.");
        }
        const discountAmount = this.price * (discountPercentage / 100);
        return this.price - discountAmount;
    }
}
exports.PhysicalProduct = PhysicalProduct;
