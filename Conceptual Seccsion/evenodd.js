const array = [45, 44, 25, 30, 31, 40, 78, 77, 99, 100];
let x = [];
let evenSum = 0;
let oddSum = 0;

for(let i = 0; i<array.length; i++){
    let x = array[i];
    // console.log(x)
    if(x%2 == 0){
     evenSum = evenSum + x;
    }
    else if(x%2!==0){
     oddSum = oddSum + x;
    }
}
   console.log('The even is: ',evenSum);
   console.log('The odd is: ',oddSum)
