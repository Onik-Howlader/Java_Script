function tenTimes(number){
    const total = number*10;
    return total;
    console.log(total)
}
const biger = tenTimes(5);
console.log(biger);

function doMath(bill1, bill2){
    const sum = bill1 + bill2;
    const diff = bill1 - bill2;
    const multiply = sum * diff;
    const result = multiply / 2;
    return result;
}

const result = doMath(10, 5)
console.log(result);