/* Calculates the total of all the TV's purchased by Tech It Easy */

function totalOriginalStock (inventory) {
    let total_original_stock = 0;
    for (let i = 0; i < inventory.length; i++) {
        total_original_stock = total_original_stock + inventory[i].originalStock;
    }
    console.log(total_original_stock);
    return total_original_stock;
}

export default totalOriginalStock;