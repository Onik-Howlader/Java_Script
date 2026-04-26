function PandCost(price){
    const singaraPrice = 7;
    const samushaPrice = 10;
    const jilipePrice = 15;
    if(typeof price.singara !== 'number' || typeof price.samusha !== 'number' || typeof price.jilipe !== 'number'){
        return 'Please check qunatity!';
    }
    else if(price.singara < 0 || price.samusha < 0 || price.jilipe < 0){
        return 'Please check valid value! ';
    }
    else{
    const total = (price.singara * singaraPrice) + (price.samusha * samushaPrice) + (price.jilipe * jilipePrice);
    return total;
    }
}
// const Quantity = PandCost({singara: 2, samusha: 'p', jilipe: 2})
// console.log(Quantity);
const Quantity = PandCost({singara: 2, samusha: 2, jilipe: 2})
console.log(Quantity);