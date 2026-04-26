const drink = 'mojo';
const food = 'Mojo'
if(drink.toLowerCase() === food.toLocaleLowerCase()){
    console.log('ami singara khaite valobasi');
}
else{
    console.log('shudu singara valo lage na');
}


const school ='Passed';
const result ='passed';
if(school.toUpperCase()===result.toLocaleUpperCase()){
    console.log('ami shcool a jbo');
}
else{
    console.log('ami shcool a jbo na');
}




const school ='passed     ';
const result =' passed';
if(school.trim()===result.trim()){
    console.log('ami shcool a jbo');
}
else{
    console.log('ami shcool a jbo na');
}

const name = 'Onik Howlader UGV';
console.log(name);
console.log(name.toLowerCase());
console.log(name.toUpperCase());