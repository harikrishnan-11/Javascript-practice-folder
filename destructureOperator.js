
let person5={
    name:"Hari",
    age:20,
}
//this is destructure methoda
const {name,age}=person5;

console.log("this is destructure operator example", name,age)

/*  Separate First Element and Rest

Given an array: [1, 2, 3, 4, 5]

Use rest operator in destructuring
Store first value in one variable and remaining in another

👉 Output:
first = 1
rest = [2, 3, 4, 5]
 */

const numbers = [1, 2, 3, 4, 5];

const [first,second, ...rest] = numbers;

console.log("first =", first);
console.log("rest =", rest);


const numbers1=[12,123,123,123,123,123,,45,,2,23,23,]
 


let person6 = {
    name: "Hari",
    age: 20,
    city: "karur"
}

const { name:firstname, ...rest1 } = person6;

console.log(firstname);   // Hari
console.log(rest1);  // { age: 20, city: "karur" }