function PicnicBudget(prticiptes){
    if(typeof prticiptes !== 'number' || prticiptes < 0){
        return "Enter valid number of prticiptes!";
    }
    else{
    let frist100cost = 0
    let second101to200cost = 0;
    let third201toall = 0;

    if(prticiptes <=100){
        const total = prticiptes * 5000;
        return total;
    }
    else if(prticiptes <= 200){
        const frist100cost = 100* 5000;
        const totalfristCost = (prticiptes-100) * 4000;
        const  reminingCost = totalfristCost + frist100cost;
        return reminingCost;
    }
    else{
        const frist100cost = 100 * 5000;
        const second200cost = 100 * 4000;
        const third200upcost = (prticiptes - 200)*3000;
        const  reminingCost = frist100cost + second200cost + third200upcost;
        return reminingCost;       
    }

}
}
const total = PicnicBudget(202);
console.log(total);