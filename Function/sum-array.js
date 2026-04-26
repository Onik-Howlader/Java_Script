// function arraySum(numbers){
//     console.log(numbers);
//     let sum=0;
//     for (const numb of numbers) {
//         const a = numb;

//         sum = sum + a;
//         console.log('the num is: ', a)
//     }
//     return sum;
// }
// const num = [1,2,3,4,5,6,7,8,9,10];
// const sum = arraySum(num);
// console.log('The sum is:', sum)

function evenNumber(number){
    console.log(number)
    let sum = 0;
    const n =[];
    for (const numb of number) {
        console.log(numb);
        if(numb % 2 === 0){
            n.push(numb)       
            sum = sum + numb;
        }
    }
    console.log(n)
    return sum;
    
}
const numbers = [1,2,3,45,65,78,34,75];
const sum = evenNumber(numbers);
console.log('The sum is: ', sum)
