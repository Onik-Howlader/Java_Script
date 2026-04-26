function avgInArray(element){
    // console.log(element)
    const odd = [];
    for (const number of element) {
        if(number % 2 === 0){
        odd.push(number)
        }
    }
        console.log(odd);    
    let sum = 0;
    for (const number of odd) {  
        sum = sum + number;
    }
    const len= odd.length;
        console.log(sum);
        console.log(len);
        const result = sum/len;
        return result;
}
const inArray = [12, 33, 24, 53, 50, 49, 66, 80, 90, 91, 98];
const avg = avgInArray(inArray);
console.log(avg)