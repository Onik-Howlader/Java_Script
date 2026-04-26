function findLargest(numbers){
    if(!Array.isArray(numbers)){ // check are you should be provide array?;
        return 'please provided array';
    }
    else{
    let find = numbers[0];
    for( let i = 0; i<numbers.length; i++){
        let number = numbers[i];
        if(typeof numbers[i] !== 'number'){ //check array index values;
            return 'Please should be check array index values'
        }
        else{
        console.log('number is:',number)
        if(number > find){ //check who's index values is largest
           find = number;
        }

        }
    }
    return find;
}
    
}

const findArray = findLargest(9);
console.log(findArray)

// const checkIndexvalue = findLargest([10, 5, 45, 87, 4,false, 92, 65, 47, 12, 100]);
// console.log(checkIndexvalue);


// const result = findLargest([10, 5, 45, 87, 4, 45, 92, 65, 47, 12, 100]);
// console.log('Find the largest value: ', result);