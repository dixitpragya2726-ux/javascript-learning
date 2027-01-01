/*
let score = 33
console.log(typeof(score))
console.log(typeof(score))
//NaN

let a = "33abc"
a = Number(a)
console.log(typeof a)
console.log(a)

// null
let b = null
b = Number(b)
console.log(b)

//undefined
let u = undefined
u = Number(u)
console.log(typeof u)
console.log(u)
*/
//Boolean Conversion
let y = "fr"
y = Boolean(y)
console.log(y)

let b = 0
b = Boolean(b)
console.log(b)

//string conversion 
let bx = 455
bx = String(bx)
console.log(typeof bx)
console.log(bx)

// -ve assignment
let val = 9
let negval = -val
console.log(negval)


//operations//
console.log(1+"2")
console.log(1+2+"2")

//NOTE:
console.log(+true)
//console.log(true+)

//Note: unary plus(+) operator is used to convert into number data type: 
/* Example: +5 gives 5 ,+true gives 1,+false gives 0,+"" && + " " gives 0 , +"hello" 
gives 0 etc.
Conclusion: when used as a  binary operator (performs additonn and concatenation).
when used as a unary operator : coverts the right elemnt int number 

imp : difference bw number coversion and unary operator
- operator coverts string into number when used as a binary operator  
*/

console.log(+true + 2);
//op :> 3
console.log(+"5" + 2);
//op :> 7
console.log(+false + "10");
//op: "010"
console.log("5" - +true);
//op : 4
console.log(+"hello" + 5);
//op : nan