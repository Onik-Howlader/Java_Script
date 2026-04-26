let a = 5;
let b = 7;
let temp = 0;

temp = a;
a = b;
b = temp;
console.log( 'A is: ',a)
console.log( 'B is: ',b)

// destructing

let x= 15;
let y= 17;
console.log(x,y);
[x,y]=[y,x];
console.log(x,y);
