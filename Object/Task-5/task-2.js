const boy = 'He is a bad o Boy, But he is hOnest persOn'

let count = 0;
let lower = boy.toLowerCase();
for(let i=0; i<lower.length; i+=1){
    if(lower[i]==='c'){
        count+=1;
    }
}
console.log('Total o/O:', count);
console.log('ase kina: ', lower.includes('c'));