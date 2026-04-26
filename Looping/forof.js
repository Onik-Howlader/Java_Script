const friends = ['onik', 'rakib', 'liza', 'sharmin', 'shamim', 'barek'];

// for off
// for(const friend of friends){
//     console.log(friend)
// }


// for i;
// for(let i=0; i<friends.length; i+=1){
//     console.log(i);
//     console.log(friends[i]);
// }

// while

const numbers  =[125,1545,154,154,178,16354,79846,46498,48979,648,4897,697,48, 50];

let i=0;
let count = 0;
while(i<numbers.length){
    console.log(numbers[i],', ');
    i+=1;
    count++;
}
console.log(count)