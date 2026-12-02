// Basic Syntex
/*array.forEach(function(element, index) {
    code
});*/

let number = [10, 20, 30, 40, 50];

number.forEach(function (num) {
  console.log(num);
});

// Using Arrow Function
const numbers = [10, 20, 30, 40, 50];

numbers.forEach((num) => console.log(num));

var Fruits = ["Mango", "Orange", "Water Melon", "Gawa"];

Fruits.forEach((fruits, index) => console.log(index, fruits));

var Fruits = ["Mango", "Orange", "Water Melon", "Gawa"];

Fruits.forEach((fruits) => console.log(fruits));

let users = ["Faizan Habib", "Hussain", "Usman Shahzad", "Hassan Shahbaz"];

users.forEach((users, index) => console.log(index, users));

let Students = ["Faizan Habib", "Hussain", "Usman Shahzad", "Hassan Shahbaz"];

Students.forEach((students) => console.log(students));

// Multiplication Numbers
/*let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nums.forEach((nums) => console.log(nums * 5));*/

// Print only even numbers
/*let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nums.forEach((nums) => {
  if (nums % 2 === 0) {
    console.log(nums);
  }
});

nums.forEach((nums) => {
  if (nums % 2 !== 0) {
    console.log(nums);
  }
});*/

// Print Positive Numbers
let nums = [-3, -4, 2, -23, 7, -12, 22];
let count = 0;

/*nums.forEach((nums) => {
  if (nums > 0) {
    count++;
  }
});

console.log("Positive Numbers:", count);*/

nums.forEach((nums) => {
  if (nums < 0) {
    count--;
  }
});

console.log("Negative Numbers:", count);
