const phones = [
    {name: 'Samsung', price: 200000, camera: '12mp', color: 'black'},
    {name: 'Oppo', price: 25000, camera: '12mp', color: 'black'},
    {name: 'Motorocla', price: 50000, camera: '12mp', color: 'black'},
    {name: 'reamle', price: 15500, camera: '12mp', color: 'black'},
    {name: 'Galaxy', price: 1220000, camera: '12mp', color: 'black'},
]

function getCheapestPhone(phoness){
    let max = phoness[0];
    for (const mobile of phoness) {
        if(mobile.price > max.price){
            max = mobile;
        }
    }
return max;
}

const cheap = getCheapestPhone(phones)
console.log("Maximum Price is: ", cheap)