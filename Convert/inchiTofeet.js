function inchiTofeet(inchi){
    const feetFraction = inchi/12;
    const feetNumber = parseInt(feetFraction);
    const feetRemende = inchi % 12;
    const feet = feetNumber + 'ft ' + feetRemende + 'inc';
    return feet;
}
const height = inchiTofeet(961);
console.log(height);

function milleTokilo(mille){
    const kilo = mille * 1.609344;
    return kilo + 'km';
}
const miles=milleTokilo(65);
console.log(miles);

function cmToml(cm){
    const cnt = (cm*10);
   const result =cnt;
    return cnt + ' ml';
}
const cmm = cmToml(50);
console.log(cmm)