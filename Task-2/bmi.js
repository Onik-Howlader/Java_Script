const weight = 120;
const height = 2;
let BMI = (weight)/(height ** 2);
console.log('BMI is:' + BMI);
if(BMI < 18.5){
    console.log('You are underweight');
}
else if(BMI >= 18.5 && BMI <=24.9){
    console.log('You are normal');
}
else if( BMI>=25 && BMI <=29.9){
    console.log('you are overweight')
}
else{
    console.log('you are obese')
}