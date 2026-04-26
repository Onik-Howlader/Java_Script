const college ={
    name:'barishal college',
    class:['11', '12'],
    events:['seience fair', 'bijoy dibos', '21 Feb'],
    unique:{
        color: 'red',
        result:{
            gpa:'4.00',
            passed: true,
            merit: 'top'
        }
    }
}


college.unique.result.gpa='5.00';
console.log(college.unique.result.gpa)


college.class[0]='13'
console.log(college.class)
