
function getMax(numbers){
    let max = numbers[0];
    for (const num of numbers) {
        if(num > max){
            max = num;
        }
    }
    return max;
}
const height = [10, 54, 64, 25, 322, 12];
const max = getMax(height);
console.log(height)
console.log("Max value is: ", max)