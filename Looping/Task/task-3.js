// ### Task 3

// Use a for...of loop to concatenate all the elements of an array into a single string.

// **Input:**
// `var numbers = ['Tom', 'Tim', 'Tin', 'Tik']`

// **Output:**

// `'TomTimTinTik'`

// var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
// let cat="";
// for (let i =0; i<numbers.length; i++) {
//    cat= numbers[i].split().join();
//    console.log(cat)
// }

var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
let cat="";
for (const name of numbers) {
    cat+=name;
}
console.log(cat)