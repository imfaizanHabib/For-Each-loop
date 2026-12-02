// Basic Syntax
// array.foreach(function(element, index) {
//     // code
// });
/* Parameters
element -> current item in array
index -> position of the item
array -> the whole array(optional) */

// Print Array Values
/* let number = [10, 20, 30];

number.forEach(function(num) {
    console.log(num);
}); */

// Using Arrow Function
/* let numbers = [30, 70, 50];
numbers.forEach(num => console.log(num)); */

// Access Index
/* let fruits = ["apple", "orange", "Mango"];

fruits.forEach((fruits, index)=>{
    console.log(index, fruits);
}); */

// Multiply Numbers
/* let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nums.forEach(nums => console.log(nums * 2)); */

// Print only even numbers
/* let nums = [1, 2, 3, 4, 5, 6, 7, 8];

nums.forEach((num) => {
  if (num % 2 === 0) {
    console.log(num);
  }
}); */

// Count Positive Numbers 
/* let nums = [-3, -2, -1, 0, 1, 2, 3];
let count = 0;
nums.forEach(nums => {
    if(nums > 0)
        count++;
})
console.log("Positive numbers:", count); */

let num = [-1, 5, 3, -2, -7, 8, 6, -4, 9];
let count = num.filter(num => num >0).length;
console.log(count);