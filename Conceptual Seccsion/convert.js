var number1 = 54.32578442;
console.log(number1);
console.log(typeof number1);
var convert = number1.toFixed(5)
console.log(convert)
var sum = (5 + parseFloat(convert));
console.log(sum)


console.log(isNaN('24'));/*যদি নাম্বার হয় বা নাম্বারে কনভার্ট করা যায় তাহলে সত্য হবে।*/
console.log(isNaN('abc')); /*যদি নাম্বার না হয় এবং নাম্বারে কনভার্ট করা যায় না তাহলে মিথ্যা হবে।*/