





import { Product } from "./Product";
import { DiscountableProduct } from "./DiscountableProduct";

export class PhysicalProduct extends Product implements DiscountableProduct {

    private _weight: number;

    constructor(
        sku: string,
        name: string,
        price: number,
        weight: number
    ) {
        super(sku, name, price);
        this._weight = weight;     }

    get formattedWeight(): string {
        return `${this._weight} kg`;     }

    override getPriceWithTax(): number {
        const taxRate = 0.10;

        return this.price + (this.price * taxRate);     }

    override displayDetails(): string {
        return `${super.displayDetails()}
Weight: ${this.formattedWeight}
Product Type: Physical`;
    }

    applyDiscount(discountPercentage: number): number {

        if (discountPercentage < 0 || discountPercentage > 100) {
            throw new Error("Discount must be between 0 and 100.");
        }

        const discountAmount = this.price * (discountPercentage / 100);

        return this.price - discountAmount;     }  }
