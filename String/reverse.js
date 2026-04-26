const sentence = 'i am a web developer.';
let letter;
let reverse;
// for (const letter of sentence) {
//     reverse = letter + reverse;
// }
//     console.log(reverse)


// console.log(sentence.split('').reverse().join(''))


for(let i = 0; i < sentence.length; i+=1){
    letter =sentence[i];
    reverse=letter+reverse;
}
console.log(reverse)