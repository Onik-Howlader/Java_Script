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


const values = Object.values(college)
console.log(values)