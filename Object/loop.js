const person ={
    name: 'Onik',
    profession: 'developer',
    salary: 50000,
    height: '2mitter',
    'married status': false,
    'fav food': ['birinay', 'meat', 'mutton']
}

for (const pro in person) {
    // console.log(prop)
    console.log(pro,':', person[pro])
    
}

const keys=Object.keys(person)
// console.log(keys)

for (const key of keys) {
    console.log(key, ':', person[key])
}