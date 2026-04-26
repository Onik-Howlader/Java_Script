function doubleNumber (items){
    const unique = [];
    for (const number of items) {
        if(unique.includes(number)===false){
            unique.push(number);
        }
    }
    return unique;
}

const inArray = [25,45,87,25,5,45,50];
const elements = doubleNumber(inArray);
console.log(elements);