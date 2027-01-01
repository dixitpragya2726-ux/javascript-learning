// UNDEFINED IN JAVASCRIPT
// 1. A variable that is declared but not assigned a value
//    has the value undefined.

let score;
console.log(score); // undefined

// 2. Converting undefined to a number gives NaN.

console.log(Number(undefined)); // NaN
console.log(+undefined);        // NaN

// 3. Relational comparisons involving undefined return false
//    because its numeric conversion results in NaN.

console.log(undefined > 0);  // false
console.log(undefined < 0);  // false
console.log(undefined >= 0); // false
console.log(undefined <= 0); // false

// 4. Special loose equality rule:
//    undefined == null is true.

console.log(undefined == null);  // true
console.log(undefined == 0);     // false
console.log(undefined == false); // false
console.log(undefined == "");    // false

//NOTE: null ke case mein there will be no conversion if operator is loose equaltiy:)

// STRICT EQULAITY OPERATOR(===)
/*
1. First, JavaScript checks whether the data types of both operands are the same.
2. If the data types are different, it immediately returns false. There is no need to compare their values.
3. If the data types are the same, JavaScript compares their values.
4. If both type and value match, it returns true; otherwise, false.
*/
console.log(5 === "5")
console.log(5 === 10)
console.log(0 === " ")
console.log("5" === "5")
console.log("5" === "05")

