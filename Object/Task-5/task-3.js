const person = 'he is A goOd person. he is';
let lower = person.toLowerCase();

if(
    lower.includes('a')&&
    lower.includes('e')&&
    lower.includes('i')&&
    lower.includes('o')&&
    lower.includes('u')
){
    console.log('String contains all vowels')
}
else{
    console.log('String does not contains all vowels');
}