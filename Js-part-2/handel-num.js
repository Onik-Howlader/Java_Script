/*

function addingNumber(num1, num2){
    console.log(typeof num1, typeof num2)
    if(typeof num1 !== "number" && typeof num2 !== "number"){
        return "please provide valid numbers"
    }
    else{
            const mul= num1 * num2;
    return mul;
    }
}

const inputNum = addingNumber(6 , 'ren');
// const result = addingNumber(inputNum);
console.log("Result is: ", inputNum);

*/

/*
function fullName(first, second){
    console.log(typeof first, typeof second)
    if(typeof first !== "string" || typeof second !== "string")
    {
        return 'please take right name';
    }
    else{
            const full = first + ' '+second;
    return full;
    }
}
const name = fullName('onik', 'howlader');
console.log('The name is: ', name)
*/

/*function getPrice(product){
    console.log(typeof product)
    if(typeof product !== 'object'){
        return 'plese provide object'
    }
    else{
        const num = product.price;
        return num;
    }
}

const price = getPrice({
    name: 'murgi', price:'200', type:'polti'
})


// const price = getPrice(5)
// console.log( price)
console.log("Price: ", price)*/

function getSecond(number){
    console.log(Array.isArray(number))
    if(Array.isArray(number) === false){
        return 'Please provide array, otherwise you won`t give real answer!';
    }
    const second = number[3];
    return second;
}

const second = getSecond([12,34,54,65]);
console.log(second);