//A constructor function is a special of function used to create and initiate multiple object of the same type 
//The function name Should be Pascal case for identification like this "function "P"erson"
//Must use New keyword.

// example 1
function Person(name){
    this.name=name;
    this.greet=function(){
        console.log(`My name is ${this.name}`)
    }
}
let person1=new Person("hari")
person1.greet()
/* 
// example 2
// Create a constructor function Person

// Properties: name, age
// Add a method greet() that prints:
// "Hi, I am <name>" */

function Person2(name, age){
    this.name=name;
    this.age=age;
    this.greet=function(){
        console.log(`Hi,I am ${this.name}`)
    }
}
let person2=new Person2("sita", 25)
person2.greet()

/* 
example 3
Create a constructor function Car
Properties: brand, model, year
Add a method getDetails() that returns all details as a string */

  function Car(brand,model,year){
    this.brand=brand;
    this.model=model;
    this.year=year;
    this.getDetails=function(){
        return(`Brand:${this.brand},Model:${this.model},Year:${this.year}`)
    }
}

let car1=new Car("bmw","x1",2026)
console.log(car1.getDetails());

/* example 4 
Create a constructor function Student
Properties: name, marks
Add a method isPassed() (pass if marks ≥ 35) */

function Student(name,marks){
    this.name=name;
    this.marks=marks;
    this.isPassed=function(){
        if(this.marks>=35){
            return(`${this.name} passed`)
        }else{
            return(`${this.name} failed`)
        }
    }
}
let hari= new Student("hari",40)
console.log(hari.isPassed())

/* 

example 5

Create a constructor function Rectangle

Properties: width, height
Methods:
getArea()
getPerimeter() */

function Retangle(width,height){
    this.width=width;
    this.height=height;
    this.getArea=function(){
        return(`Area of rectangle is ${this.width*this.height}`)
    }
    this.getPerimeter=function(){
        return(`Perimeter of rectgangle is ${2*(this.width+this.height)}`)
}
}
let rectangle1= new Retangle(3,12)
console.log(rectangle1.getArea())
console.log(rectangle1.getPerimeter())