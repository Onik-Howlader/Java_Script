function isLeapYear(year){
    if((year % 100 !== 0) && (year % 4 === 0)){
        return true;
    }
    else if((year % 100 === 0) && (year % 4 === 0)){
        return true;
    }
    else{
        return false;
    }
}
const isLeap = isLeapYear(2025);
const isLeap2 = isLeapYear(2024);
const isLeap3 = isLeapYear(2052);
const isLeap4 = isLeapYear(2022);
// const years = isLeapYear(isLeap);
console.log(isLeap, isLeap2, isLeap3, isLeap4);