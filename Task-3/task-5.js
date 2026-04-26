// 5. Combining Arrays

// **Instructions:**

// 1. Create two arrays of your choice.
// 2. Use the concat method to combine the two arrays into a new array.
// 3. Print both the original arrays and the combined array using console.log().
const books = ['C++', 'Python', 'C#', 'Javascript', 'pascle'];
const country = ['austolia', 'japan', 'chaina'];
const names = ['onik', 'rakib', 'shamim', 'liza'];
let num = [12, 5, 45, 54.5, 45.6, 78.66, 78];
console.log(books);
console.log(country);
console.log(names);
console.log(num);
num.shift();
num.unshift(12548);
const combine= num.concat(country, names, books);
console.log(combine);