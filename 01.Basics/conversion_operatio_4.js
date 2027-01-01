let num1,num2 ,num3
num1 = num2 = num3 = 2+2

let gamecounter = 100;
gamecounter++;
console.log(gamecounter)

//types of increment : a) ++x <preincr> b) x++ <postincr>

let x = 5;

let a = x++;  // Post-increment
let b = ++x;  // Pre-increment

console.log(a); //5
console.log(b); // 7
console.log(x); // 7

/*Summary: in post increment we are first assigning x to a and then increasing x .Therfore it stores 5
in pre increment we are first increasing x by one and then assigning it to be .
SAME GOES FOR DECREMENT ALSO:)
*/