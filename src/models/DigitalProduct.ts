



import { Product } from "./Product";

export class DigitalProduct extends Product {

// Private property for digital product file size
    private _fileSize: number;


 // Constructor
    constructor(
        sku: string,        name: string,
        price: number,
        fileSize: number
    ) {

    
// Call the Product base class constructor
        super(sku, name, price);

        this._fileSize = fileSize;

    }


 // Getter that returns formatted file size
    get formattedFileSize(): string {

        return `${this._fileSize} MB`;       }


 // Override the base class tax calculation
    override getPriceWithTax(): number {

        const taxRate = 0; 

        return this.price + (this.price * taxRate);     }


  // Override the base class display method
    override displayDetails(): string {

        return `${super.displayDetails()}
File Size: ${this.formattedFileSize}
Product Type: Digital`;

    }  }

