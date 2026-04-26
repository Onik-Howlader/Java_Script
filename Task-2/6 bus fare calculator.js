/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/
let regularFare = 800;
let age = 10;
let isStudent = true;
let finalFare;

const 
if(age < 10){
    console.log('free');
}
else if(isStudent){
    finalFare = regularFare*50/100;
    console.log('regularFare');
}
else if(age >=60){
    finalFare=regularFare*15/100;
        console.log('regularFare');
}
else{
    finalFare=regularFare;
    console.log('finalFare');
}