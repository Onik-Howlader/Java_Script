function monthlySavings(arr, livingCost){
    let result = [];
    let sum = 0;
    let savings = 0;
    let difference = 0;
    if(!Array.isArray(arr) || typeof livingCost !== 'number'){
        return 'Invalid input';
    }
    for(let value of arr){
        if(value >= 3000){
            result.push((value*20 / 100));
            sum = value - result;
            let re = value + sum;
            savings = re - livingCost;

        }      
        else if(value < 3000){  
                sum = value + sum;
                savings  = sum - livingCost;      
    }   
}
    if(savings<0){
        return 'earn more';
    }
return savings
}
const result = monthlySavings([1000, 2000, 2500], 5000);
console.log(result);