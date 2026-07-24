/* Calculates the total number of products in the current inventory that still needs to be sold */

/* ======== Imports ======================================================================== */
/* =============== constants =============================================================== */
import {inventory} from './../constants/inventory.js'

/* =============== functions =============================================================== */
import totalProductSold from './totalSales.js'
import totalOriginalStock from './totalOriginalStock'

/* ======== Export function ================================================================ */

function totalProductsToSell () {
    let total_products_to_sell = totalOriginalStock(inventory) - totalProductSold(inventory);

    console.log(total_products_to_sell);
    return total_products_to_sell;
}

export default totalProductsToSell;