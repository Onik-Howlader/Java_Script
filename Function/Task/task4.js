function count_zero(binaryString){
    let count = 0;
    for(let char of binaryString){
        if(char ==='1'){
            count+=1;
        }
    }
    return count;
}
const count = count_zero("1011010")
console.log(count);
