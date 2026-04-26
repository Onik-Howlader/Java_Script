function even_Odd(number){
console.log(number)
if(number%2===0){
    const result = "Even";
    return result;
}
else{
    const result = "Odd";
    return result;   
}
}
const num = 51;
const result = even_Odd(num);
console.log(result);