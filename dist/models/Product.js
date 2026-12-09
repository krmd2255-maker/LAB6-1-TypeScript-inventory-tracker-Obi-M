"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    // Constructor
    constructor(sku, name, price) {
        this._sku = sku;
        this._name = name;
        this._price = price;
    }
    // Getter for SKU
    get sku() {
        return this._sku;
    }
    // Getter for name
    get name() {
        return this._name;
    }
    // Getter for price
    get price() {
        return this._price;
    }
    // Display product details
    displayDetails() {
        return `SKU: ${this.sku}
Product: ${this.name}
Price: $${this.price.toFixed(2)}`;
    }
    // Calculate final price including applicable tax
    getPriceWithTax() {
        return this.price;
    }
}
exports.Product = Product;
