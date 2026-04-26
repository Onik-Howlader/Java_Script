/***

if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
*/

let yourScore = 10;
let friendScore = 79;
if(yourScore>=80){

    if(yourScore>=80 && yourScore<=100){
        console.log('Go to for a lunch');
    }
else if(friendScore<=79 && friendScore>=60){
        console.log('Good Luck! next time');
}
else if(friendScore<=59 && friendScore>=40){
        console.log('keep your friend`s message unseen.');
}
else{
         console.log('block your friend.');   
}
}
else{
    console.log('Go to home and sleep and act sad')
}