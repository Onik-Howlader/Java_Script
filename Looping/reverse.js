// const names = [1,2,3,4,5,6,7,8,9,10];
// without loop
// names.reverse()
// console.log(names)

// for of loop
// const rev_nam=[];
// for(const nam of names){
// rev_nam.unshift(nam);
// }
//     console.log(rev_nam)

// with for i loop
const names =['elon', 'mark', 'bill gates', 'trump'];
let num;
for(let i = names.length-1; i>=0; i-=1){
    num=names[i];
    console.log(num)
}