let regularFare = 800;
let age = 60;
let isStudent = true;
let finalFare;
let finalPay;
 
if(age < 10){
    console.log('free');
    console.log('age:' +age);
}
else if(isStudent){
    finalFare = regularFare*50/100;
     finalPay=finalFare-regularFare;
        console.log('finalFare:' +finalPay);
    console.log('student');
}
else if(age >=60){
    finalFare=regularFare*15/100;
     finalPay=finalFare-regularFare;
        console.log('finalFare:' +finalPay);
        console.log('age:' +age);
}
else{
    finalFare=regularFare;
    console.log('finalFare');
    console.log(age);
}