function details(info){
    if(typeof info !== 'object'){
        return 'should be object';
    }
    else if(!info.name || !info.age || !info.address){
        return "object must contain name, age and address property";
    }
    else if(typeof info.name !== 'string' || typeof info.age !== 'number'){
        return 'name should be string, age should be number';
    }
    else if(info.age < 0){
        return 'Please type valid age';
    }
    return `My name is : ${info.name}. My age is: ${info.age}. My address is: ${info.address}`;
}

const result = details({name: "ONIk", age: 24, address: "billabari road: 10"});
console.log(result)