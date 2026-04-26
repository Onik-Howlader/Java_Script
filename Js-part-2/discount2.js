/**
 * first100 --> 100
 * second200 --> 90
 * above200 --> 70
 */

function discountLayer(quantity){
    const first100price = 100;
    const second100price = 90;
    const above200price = 70;

    if(quantity <=100){
        const total = quantity * first100price;
        return total;
    }
    else if(quantity <= 200){
        const first100total = 100 * first100price;
        const remainingQuantity = quantity - 100;
        const remainingTotal = second100price * remainingQuantity;
        const total = first100total + remainingTotal;
        return total;
    }
    else{
        const first100total = 100 * first100price;
        const second100Total = 100 * second100price;
        const thirdPrice = quantity - 200;
        const above200Total = 70 * thirdPrice;
        const total = first100total + second100Total + above200Total;
        return total;
    }
}

const itemsQuantity = 202;
const total = discountLayer(itemsQuantity);
console.log('Total Price:', total);