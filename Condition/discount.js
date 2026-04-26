const price = 500;
const age = 31;

if(age >= 70){
    const discount = price * 50 /100;
    const payment = price - discount;
    console.log(payment);
}
else if(age >= 60){
    const discount = price * 25 /100;
    const payment = price - discount;
    console.log(payment);
}
else if(age >= 40){
    const discount = price * 15 /100;
    const payment = price - discount;
    console.log(payment);
}
else if(age <= 40 && age >= 20){
    const discount = price * 10 /100;
    const payment = price - discount;
    console.log(discount);
    console.log(payment);
}
else{
    console.log('Free eat for you');
}