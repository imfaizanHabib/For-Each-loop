// Basic syntex 
/*array.forEach(function(element,index) {
    // code
})*/


// Print Array value
/*let number = [ 10, 20, 30];

number.forEach(function(num) {
    console.log(num);
})*/

// Using Arrow function
/*let number = [ 10, 20, 30 ];

number.forEach(num => console.log(num));*/

// Access index
let fruits = ['Orange', 'Mango', 'Apple'];

fruits.forEach((fruits, index) => {
    console.log( index, fruits);
})

/*let users = ['Faizan Habib', 'Hussain Zaidi', 'Zainab Usman', 'Malaika Saeed', 'Khatija Qadir'];

users.forEach((users, index) => {
    console.log(index, users);
})
let students = ['Faizan Habib', 'Hussain Zaidi', 'Zainab Usman', 'Malaika Saeed', 'Khatija Qadir'];

students.forEach(students => console.log(students));*/

// Multiply Numbers
/*let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];

nums.forEach(nums => console.log(nums*5));*/

// Print only even numbers
/*let nums = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];

nums.forEach((num) => {
    if (num%2!==0) {
        console.log(num)
    }
});*/

// Print Positive Numbers
/*let nums = [ -2, 3, -4, 5, 6, 22, -7, 8, -9, 10 ];
let count = 0;
nums.forEach((nums) => {
    if (nums > 0) {
        count++;
    }
});
console.log("Positive number :", count);*/