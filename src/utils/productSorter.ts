

    


// -----
// Product Sorter
// -----


import { Product } from "../models/Product";


// ----
// Sort Product by Price (Lowest price to highest price)
// ----


export function sortByPrice(products: Product[]): Product[] {

    return [...products].sort((a, b) => a.price - b.price);

}


// -----
//  Sort Products by Name
// ----

export function sortByName(products: Product[]): Product[] {

    return [...products].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

}


