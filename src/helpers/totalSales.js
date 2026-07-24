/* Calculates the total sales of a product */

function totalProductSold(inventory) {
    let totalSold = 0;
    for (let i = 0; i < inventory.length; i++){
        totalSold = totalSold + inventory[i].sold;
    }
    console.log(totalSold);
    return totalSold;
}

export default totalProductSold;