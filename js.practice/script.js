// console.log("hello");
// alert("hello");
// let name="Tony stark";
// console.log(name);
// // const age = 34;
// // console.log(age);
// x=null;
// y=undefined;
// // console.log(y);
// const Student ={
//     Fullname: "tony",
//     age: 34,
//     cgpa: 9.5,
//     isActive: true,

// };
// // Student["age"]= Student["age"]+1;
// console.log(Student["age"]);
// const product ={
//     tittle:"ball pen",
//     raiting:4,
//     offer:5,
//     price:250,

// };
// console.log(product);

// const profile ={
//     id=kanpri,
//     isFollowed:true,
//     followers: 2000,
//     following: 180,
//     username: "kanpri_07",
// };
// console.log(typeof
// profile["isFollowed"];
// )
// 

// let a=6;
// let b=5;
// let cond1 = a<b;
// let cond2 = a===6;
// console.log("cond1 && cond2 =",cond1 && cond2   );
// console.log("cond1 || cond2 =",cond1 || cond2   );
// console.log("!cond1 =",!cond1   );

// let mood = "dark-mode";
// let color;
// if(mood ==="dark-mode"){
//     color = "black";
// }

// let age = 20;
// if(age >=18){
//     console.log("can vote!");
// }
// else{
//     console.log("cannot vote!");
// }
// age>18 ? console.log("can vote") : console.log("can't vote");

// let NUM =prompt("Enter a Number :");
// if(NUM % 5 ===0){
//     console.log("nUMBER IS MULTIPLE OF 5");
// }
// else{
//     console.log("NUMBER IS NOT MULTIPLE OF 5");
// }

// for(let i=1; i<=5; i++){
//     console.log("Apna collage Silicon University");
// }
// var i =1;
// while(i<=5){
//     console.log("Apna collage Silicon University");
//     i++;
// }
// do{
//     console.log("Apna collage Silicon University");
//     i++;
// }
// while(i<=10);

// //for of loop
// let colors =["red","green","blue","yellow"];
// for(let color of colors){
//     console.log(color);
// }

//ps-01
// for(let n=0;n<=10;n++){
//     if(n%2 ===0)
//     console.log("The number is ",n);
// }

//ps-02
//let gameNo =25;
// let userGuess = prompt("Guess a number between 1 to 100 :");
// if(userGuess == gameNo){
//     console.log("Your guess is right!");
// }
// else if(userGuess < gameNo){
//     console.log("Your guess is too low!");
// }
// else{
//     console.log("Your guess is too high!");
// }


// let obj ={
//     item:"pen",
//     price:10,

// };
// let output='the cost of ${obj.item} is ${obj.price} rupees';

// let str = "silicon university";
// let newStr=str.toUpperCase();
// let new2=str.toLocaleLowerCase();
// console.log(str)
// console.log(str);
// console.log(newStr);

// console.log(str.length);
// // console.log(str[3]);
// // //template Literals
// // let specialString ="this is a template literal";
// // console.log(specialString);
// // console.log(typeof specialString)

// let str1= "1,2,3,4,5"
// let str2="apna";
// let str3="collage";
// let res = str2.concat(str1);
// console.log(res);
// console.log("hello "+ str2 + str3 );
// str1.charAt(3);

//DOM

let heading = document.getElementById("heading");
let parahs = document.getElementsByTagName("p");
let allEl = document.querySelectorAll(".myclass");
console.dir(allEl)

