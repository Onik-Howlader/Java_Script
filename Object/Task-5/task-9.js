let student = {
    name: 'Ariana Grande',
    age: 21,
    city: 'Gaibandha',
    isStudent: true,
    'your profession': 'software engineering'
};

let count = 0;
for (const key in student) {
        count++;
}
console.log(count)