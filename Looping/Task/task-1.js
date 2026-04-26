// ### Task 1

// Write a JavaScript code to reverse the array colors `without using the reverse method`.

// **Input:**
// `const colors = ['red', 'blue', 'green', 'yellow', 'orange']`

// **Output:**

// `['orange', 'yellow', 'green', 'blue', 'red']`

const colors = ['red', 'blue', 'green', 'yellow', 'orange']
// const color=colors.reverse()
// const rev_color =[]
// for(const color of colors){
//     rev_color.unshift(color)
// }
// console.log(rev_color)
let rev_color;
for(let i=colors.length-1; i>=0; i-=1){
    rev_color=colors[i];
    console.log(rev_color)
}