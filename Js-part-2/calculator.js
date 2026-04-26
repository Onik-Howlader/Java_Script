function add(num1, num2){
    const sum = num1 + num2;
    return sum;
}

function subtract(num1, num2){
    const sub = num1 - num2;
    return sub;
}

function multiply(num1, num2){
    const mul = num1 * num2;
    return mul;
}

function divide(num1, num2){
    const div = num1 / num2;
    return div;
}

function calculator(a, b, operation){
    if(operation === 'add'){
        const result = add(a, b);
        return result;
    }
    else if( operation === 'sub'){
        const result = subtract(a, b);
        return result;
    }
    else if(operation === 'mul'){
        const result = multiply(a, b);
        return result;
    }
    else if(operation === 'div'){
        const result = divide(a, b);
        return result;
    }
    else{
        return "only 'add', 'subtract', 'multiply', 'divide' operation is allowed";
    }
}

const total = calculator(5, 7, 'sub');
console.log('The output is: ', total)