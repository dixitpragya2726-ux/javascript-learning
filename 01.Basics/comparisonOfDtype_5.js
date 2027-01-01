/*
COMPARISON OPERATORS

Comparison operators compare two values
and return a Boolean result (true/false).

>   Greater than
<   Less than
>=  Greater than or equal to
<=  Less than or equal to
==  Loose equality
!=  Loose inequality
=== Strict equality
!== Strict inequality
*/

/*
STRING COMPARISON

When both operands are strings:
- JavaScript compares them lexicographically.
- Comparison happens character by character.
- Unicode values determine character ordering.
- It does not compare their numerical values.

Example:
*/

console.log("2" > "10"  )     // true
console.log("apple" > "banana") // false
/*
When comparing a string and a number,
JavaScript generally converts the string
into a number for relational comparison.
*/

//Important NULL comparision :)
console.log(null == 0) // false
console.log(null == "") //false
console.log(null == false) // false
console.log(null == undefined) // false 
 /* the loose equality comparision operator  do not convert null into the another data type for thie comparision .
 null == undefined because bith means the same thing , Otherwise otheres are false :)
*/

//Undefined :)
let age; // age is undefined beacuse we havent assigned any value to

