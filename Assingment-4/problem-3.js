function deleteInvalids(array){
    let result = [];
    if(!Array.isArray(array)){
        return 'Invalid';
    }
    else{
        for (const items of array) {
            if(typeof items === 'number'){
                result.push(items);
            }
        }
        return result;
    }
}
const number = deleteInvalids([12, '65', 64, {name: 'onik'}, 's', 65]);
console.log(number)