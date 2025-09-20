// // print hello
// function hello() {
//     console.log("hello");

// }
// hello();
// // print no.s
// function numbers() {
//     for (let i = 1; i <= 5; i++) {
//         console.log(i);
//     }
// }
// numbers();
// // IS Adults
// let age = 15;
// function IsAdult(age) {
//     if (age >= 18) {
//         console.log("Adult");
//     }
//     else
//         console.log("Not Adult");

// }
// IsAdult();
// // roll a dice
// function rolldice() {
//     let op = Math.floor(Math.random() * 6) + 1;
//     console.log(op);
// }

// rolldice();
// rolldice();
// rolldice();
// rolldice();
// rolldice();
// rolldice();
// // sum of 2 no.s
// let a;
// let b;
// function sum(a, b) {
//     let sum = a + b;
//     console.log(sum);
// }
// sum(5, 7);
// sum(20, 10);
// sum(200, 4);

// // calculate avg
// function avg(a, b) {
//     console.log((a + b) / 2);
// }
// avg(10, 20);

// // print table
// function table(n) {
//     for (let i = 1; i <= 10; i++) {
//         console.log(n * i);
//     }
// }
// table(5);

// // hign order function
// function multipleGreet(func, count) {
//     for (let i = 1; i <= count; i++) {
//         func();
//     }

// }
// let greet = function () {
//     console.log("Good Morning");
// }
// multipleGreet(greet, 3);

// // Factory FUnction - higher order function (return)
// function oddEvenFactory(request) {
//     if (request == "odd") {
//         let odd = function (n) {
//             console.log(!(n % 2 == 0));
//         }
//         return odd;
//     }
//     else if (request == "even") {
//         let even = function (n) {
//             console.log(n % 2 == 0);
//         }
//         return even;
//     }
//     else {
//         console.log("invalid request");
//     }
// }
// let request = "even";//even
// let fun = oddEvenFactory(request);
// fun(5);
// fun(10);

// //calculator
// const calculator = {
//     add: function (a, b) {
//         return a + b;
//     },
//     sub: function (a, b) {
//         return a - b;
//     },
//     mul: function (a, b) {
//         return a * b;
//     },
//     div: function (a, b) {
//         if (b != 0) {
//             return a / b;
//         }
//         else {
//             return "division by zero is not possible";
//         }
//     }
// }


// // Ass - 07
// // this keyword
// const students={
//     name:"prisu",
//     age:21,
//     branh: "cse",
//     eng:95,
//     maths:93,
//     phy:97,
//     getAvg(){
//         let avg = (this.eng +this. maths + this.phy)/3;
//         console.log(avg);
//     }
// }
// arrow function
let sum = (a, b) => {
    console.log(a + b);
};

let cube = (n) => {
    console.log(n * n * n);
};

// implicit return
const add = (a, b) => a + b;


console.log("hi there!");
setTimeout(
    () => {
        console.log("Apna Ghar");
    }, 5000);
console.log("Welcome to ...");
console.log("silicon university");

let id = setInterval(
    () => {
        console.log("Sneha Nayak");
    }, 2000);
let id2 = setInterval(
    () => {
        console.log("Priyansu Panda");
    }, 3000);









