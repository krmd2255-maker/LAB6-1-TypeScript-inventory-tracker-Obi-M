"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DigitalProduct = void 0;
const Product_1 = require("./Product");
class DigitalProduct extends Product_1.Product {
    // Constructor
    constructor(sku, name, price, fileSize) {
        // Call the Product base class constructor
        super(sku, name, price);
        this._fileSize = fileSize;
    }
    // Getter that returns formatted file size
    get formattedFileSize() {
        return `${this._fileSize} MB`;
    }
    // Override the base class tax calculation
    getPriceWithTax() {
        const taxRate = 0;
        return this.price + (this.price * taxRate);
    }
    // Override the base class display method
    displayDetails() {
        return `${super.displayDetails()}
File Size: ${this.formattedFileSize}
Product Type: Digital`;
    }
}
exports.DigitalProduct = DigitalProduct;
