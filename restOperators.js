/* rest opreator only use in function arguments like funtion f_name(...person) */

function add(...values){

    return values.reduce((a,b)=>a+b)
}
let result=add(1,2,3,4,5,6,7,8)
console.log("this is rest operator",result);

/* 1. Sum of Unlimited Numbers

Create a function sum(...numbers)

It should take any number of arguments
Return the total sum

👉 Example:
sum(1, 2, 3, 4) → 10 */

function sum(...numbers){
    return numbers.reduce((a,b)=>a+b)
}
let Number=sum(1,2,3,4,5,6,7,8,9,10)
console.log("Sum of Unlimited Numbers using Rest Operator",Number);

/* 2. Find Maximum Number

Create a function findMax(...nums)

Return the largest number from given arguments

👉 Example:
findMax(10, 5, 20, 8) → 20 */

const max=(...nums)=> Math.max(...nums)

let Numbers1=max(1,2,3,235,346,45,754,7,456,234,23,5436,46,346,6446464612)
console.log("Find Maximum Number using Rest Operator",Numbers1);




