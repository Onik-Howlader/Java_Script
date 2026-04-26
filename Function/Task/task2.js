function evenOdd(number){
    console.log(number)
    if(number%2===0){
        const result = number/2;
        return result;
    }
    else{
        const result = number*2;
        return result;
    }
    // return result;
}
const num = 49;
const result = evenOdd(num);
console.log(result);