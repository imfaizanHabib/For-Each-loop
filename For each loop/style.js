// Basic syntex
/*array.forEach(fucntion(Element,index) {
    // code
});*/

let number = [10, 20, 30, 40, 50];

number.forEach(function (num) {
  console.log(num);
});

const numbers = [10, 20, 30, 40, 50];

numbers.forEach((num) => console.log(num));

/*var fruits = ['Mango', 'Orange', 'Water Melon'];
fruits.forEach(function(fruits, index) {
    console.log(index, fruits);
});*/
var fruits = ["Mango", "Orange", "Water Melon"];
fruits.forEach((fruits, index) => {
  console.log(index, fruits);
});

let users = ["Faizan Habib", "Hussain Zaidi", "Hassan Shehbaz"];

users.forEach(function (users, index) {
  console.log(index, users);
});
let person = ["Faizan Habib", "Hussain Zaidi", "Hassan Shehbaz"];

person.forEach((person, index) => {
  console.log(index, person);
});

// Multiplication Numbers
/*let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];

nums.forEach(nums => console.log(nums*5));
*/
// Print only even numbers
let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

num.forEach(function (num) {
  if (num % 2 === 0) {
    console.log(num);
  }
});

// Print odd numbers
/*let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];

nums.forEach((nums) => {
    if (nums %2!==0) {
        console.log(nums);
    }
})*/

// Print Positive numbers
/*let nums = [ 1, -2, 3, -4, 5, -6, 7, 8, -9, 10 ];
let count = 0;
nums.forEach((nums) => {
    if (nums > 0) {
        count++;
    }
})
console.log("Print Positive Numbers:", count);*/
// Print Positive numbers
let nums = [1, -2, 3, -4, 5, -6, 7, 8, -9, 10];
let count = 0;
nums.forEach((nums) => {
  if (nums < 0) {
    count--;
  }
});
console.log("Print Negative Numbers:", count);
