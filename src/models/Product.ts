





export abstract class Product {

    // Private properties
    private _sku: string;      private _name: string;
    private _price: number;


 // Constructor
    constructor(sku: string, name: string, price: number) {
 
        this._sku = sku;           this._name = name;
        this._price = price;     }


 // Getter for SKU
    get sku(): string {
        return this._sku;     }

 // Getter for name
    get name(): string {
        return this._name;     }

 // Getter for price
    get price(): number {
        return this._price;     }


  // Display product details
    displayDetails(): string {

        return `SKU: ${this.sku}
Product: ${this.name}
Price: $${this.price.toFixed(2)}`;

    }

  // Calculate final price including applicable tax
    getPriceWithTax(): number {

        return this.price;

    }  }
