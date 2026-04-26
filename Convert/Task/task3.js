function vowelCount(vowel){
    // console.log(vowel)
    let letter1 = 'a';
    let letter2 = 'e';
    let letter3 = 'i';
    let letter4 = 'o';
    let letter5 = 'u';
    let count = 0;
    let find =[];
    for (const leter of vowel) {
        if(leter===letter1||leter===letter2||leter===letter3||leter===letter4||leter===letter5){
            count+=1;
            find.push(leter);
        }
    }
    console.log('Find the vowel is: ',find)
    return count;
}
const alphaber = ['a','b','c','e','i','k','x','s','u','y','t','o','o','u','a'];
const count = vowelCount(alphaber);
console.log(count)