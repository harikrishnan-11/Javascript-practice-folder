/* the spread operator only use in array
 */


/* Copy an array
Given: let arr = [1, 2, 3]
Create a new copy using spread operator */

let arr = [1, 2, 3];
let copyArr=[...arr]
console.log(copyArr)

/* Merge two arrays

Given: , arr2 = [3, 4]
Combine them into one array */

let arr1 = [1, 2]
let arr2=[3,4]

let Combine=[...arr1,...arr2]
console.log(Combine);


/* 
Add elements while copying

Given: [1, 2, 3]
Create a new array: [0, 1, 2, 3, 4] using spread */

let arr3=[1,2,3]

let newArr=[0,...arr3,4]
console.log(newArr);

/* Copy an object

Given:

let person = { name: "Hari", age: 23 }
Create a copy using spread */

let person = { name: "Hari", age: 23 }

let personNew={...person}
console.log(personNew);


/* Override properties

Given:

let user = { name: "Hari", age: 23 }
Create new object with updated age = 25 using spread */

let user = { name: "Hari", age: 23 }

let updatedUser={...user,age:25}
console.log(updatedUser)


/* Pass array as function arguments
Create a function add(a, b, c)
Pass values using spread from array [1, 2, 3] */

function add(a,b,c){
    return a+b+c;
}
let arr4=[1,2,3]
let addValues=add(...arr4)
console.log(addValues)