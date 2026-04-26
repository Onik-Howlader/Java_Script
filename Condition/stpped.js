const price = 5800;

if(price>=5700){
    const discount = price * 10 / 100;
    console.log(discount);
    const payment = price - discount;
    console.log(payment)
}
else{
    console.log(price);
}