const person ={
    name: 'Onik',
    profession: 'developer',
    salary: 50000,
    height: '2mitter',
    'married status': false,
    'fav food': ['birinay', 'meat', 'mutton']
}
person['salary']=900000;
const keyPoint =person['salary'];
console.log(person.name)
console.log(keyPoint)
console.log(person['married status'])
person['fav food']=['checken', 'beaf','polap']
console.log(person['fav food'])