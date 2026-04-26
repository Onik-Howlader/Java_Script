// get 100 -> 100
// get 101 -> 90
// get 201 -> 70

function discountedPrice(quantity){
        if(quantity <= 100){
            const total = quantity * 100;
            return total;
        }
        else if(quantity <= 200){
            const total = quantity * 90;
            return total;
        }
        else{
            const total = quantity * 70;
            return total;
        }
}

const total = discountedPrice(201);
console.log("Total Price: ", total)