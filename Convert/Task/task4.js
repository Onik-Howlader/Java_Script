
// function longestWord(sentence) {
//   let words = sentence.split(" ");
//   let longest = "";

//   for (let word of words) {
//     if (word.length > longest.length) {
//       longest = word;
//     }
//   }

//   return longest;
// }

function longestWord(sentence){
    let words = sentence.split(" ");
    console.log(words)
    let longest = " ";
    for(let word of words){
        if(word.length>longest.length){
            longest = word;
        }
    }
    return longest;
}

let text = "I am learning Programming to become a programmer";
console.log(longestWord(text));