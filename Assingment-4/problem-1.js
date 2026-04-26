function calculateMoney(ticketSale){

    if(typeof ticketSale !== "number" || (ticketSale < 0)){
        return 'Invalid Number';
    }
    else{
    const ticketPrice= 120;
    const darawonCost = 500;
    const stafCost = 50;
    const total = ((ticketPrice*ticketSale)-((stafCost*8)+darawonCost));
    return total;        
    }
}

const total = calculateMoney(-1055);
console.log(total);