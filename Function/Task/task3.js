function sumArray(inArray){
    let sum = 0;
    const n = [];
    for (const store of inArray) {
        n.push(store);
          console.log(store)
          sum = sum + store;
    }
     console.log(n)
     const stored = sum;
     return stored;
}
const numbers = [2,4,7,3,4,5,7];
const stored = sumArray(numbers);
console.log(stored)