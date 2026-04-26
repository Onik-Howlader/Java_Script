const str = 'ami holam sokel belar pakhi';
let result = str
.split(" ")
.map(word=>word.charAt(0).toUpperCase()+word.slice(1))
.join(' ');
console.log(result);