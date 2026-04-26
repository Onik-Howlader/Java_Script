function checkName(name){
    if(typeof name !== 'string'){
        return 'invalid input';
    }

    else{
        let lastChar = name.slice(-1).toLowerCase();

        if('aeiouyw'.includes(lastChar)){
            return 'Good Name';
        }
        else{
            return 'Bad name';
        }
    }
}

const result = checkName('RAFEE');
console.log(result);