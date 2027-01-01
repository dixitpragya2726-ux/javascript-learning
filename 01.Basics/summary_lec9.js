/*
In JavaScript, data types are broadly divided into two categories based on their memory behaviour and how values are accessed and assigned.
The first category is **Primitive Data Types**
(7) 
String, Number, Boolean, BigInt, Undefined, Null and Symbol.

The second category is **Non-Primitive (Reference) Data Types**
(3) Objects, Arrays and Functions. These involve reference-based assignment and have different memory behaviour compared to primitive types.
*/

//Non-primitive:>
//Array:)
const heros = ["Shaktiman","Naagraj","Doga"]

//Objects:) key-value pairs.
let obj = {
    name: "Pragya Dixit",
    age: 20,
}

// functions:
const myfunction = function(){
    console.log("Hello World")
}

// data type ?? -> use typeof
let x = null
console.log(typeof(x)) //object
console.log(typeof(myfunction))

