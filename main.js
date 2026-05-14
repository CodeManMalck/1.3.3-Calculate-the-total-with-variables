// Write your code below
var bill = 32.15;

var tax = bill * 0.08;

var tip = bill * 0.2;

var total = bill + tax + tip;

console.log(Math.round(total * 100) / 100);