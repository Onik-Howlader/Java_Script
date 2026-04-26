function countTime(number){
    let count = 0;
    let find = 45;
    const a =[];
    for (const itmes of number) {
         a.push(itmes);
        if(itmes === find){
            count +=1;
 
        }
    }
        console.log(a)
        return count;
                
}
const elements = [45,87,65,45,8,45,26, 26,8];
const element = countTime(elements)
console.log('It has: ',element)