function maxOfThree(num1, num2, num3){
    if(num1>num2 && num1>num3){
        console.log("number 1 is the final boss");
    }
    else if(num2>num1 && num2>num3){
        console.log("number 2 is the final boss");
    }
    else{
        console.log("number 3 is the final boss")
    }
}

const result = maxOfThree(20, 5, 122);