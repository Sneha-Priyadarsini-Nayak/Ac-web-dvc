// let btn = document.querySelector("button");
// btn.addEventListener("click",function(){
//     console.log("generate random color");
// });

// function getRandomColor(){
//     let red = Math.flore(Math.random()*255);
//     let blue = Math.flore(Math.random()*255);
//     let green = Math.flore(Math.random()*255);
// }

// let color = `(${red},${blue},${green})`;
// return color;

// let p = document.querySelector("p");
// p.addEventListener("click",function(){
//     console.log("the para was clicked !");
// });
// let box = document.querySelector(".box")
// box.addEventListner("mouseenter",function()
// {
//     console.log("MOuse has entered the div - box");
// });

// let btn = document.querySelector("button");
// btn.addEventListener("click",function()
// {
//     console.log(this);
// });

// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");


// btn.addEventListener("click", function () {
//     console.log(this);
//     console.log(this.innerText);
//     this.style.backgroundColor = "blue";
// });
// p.addEventListener("click", function () {
//     console.log(this);
//     console.log(this.innerText);
//     this.style.backgroundColor = "pink";
// });
// h1.addEventListener("click", function () {
//     console.log(this);
//     console.log(this.innerText);
//     this.style.backgroundColor = "green";
// });
// h3.addEventListener("click", function () {
//     console.log(this);
//     console.log(this.innerText);
//     this.style.backgroundColor = "red";
// });

// keyboard Events

// let btnn = document.querySelector("button");
// btnn.addEventListener("click",function(event)
// {
//     console.log(event);
//     console.log("button clicked !");
// });
// btnn.addEventListener("dblclick",function(event)
// {
//     console.log(event);
//     console.log("button double clicked !");
// });
//keydown - ket clicked  keyup- key realesed   ket

// let inp = document.querySelector("input");
// inp.addEventListener("keyup",function(event)
// {
//     console.log("key event :",event.key);
//     console.log("Key was relesed");
// });
// inp.addEventListener("keyup",function(event)
// {
//     console.log("key code :",event.code);
//     console.log("Key was relesed");
// });
// inp.addEventListener("keydown",function(event)
// {
//     console.log("code = ",event.code);
//     if(event.code == "KeyU"){
//         console.log("charecter move up");
//     }
//     else if (event.code == "KeyD"){
//         console.log("charecter move down")
//     }
//     else if (event.code == "keyL"){
//         console.log("charecter move left")
//     }
//     else if (event.code == "KeyR"){
//         console.log("charecter move right")
//     }
// });

// let form = document.querySelector("form");
// form.addEventListener("submit",function(event)
// {
//     event.preventDefault();
//     console.log("form Submitted");
//     let input=document.querySelector("input");
//     console.dir(input);
//     console.log(input.value);
//     let user = document.querySelector("#user");
//     let pass = document.querySelector("#pass");
//     console.log(user.value);
//     console.log(pass.value);
//     alert(`hi ${user.value},your password is set to ${pass.value}`);
// });

function one() {
    return 23;
}
function two() {
    return one() + one();
}
function three() {
    let ans = two() + one();
    console.log(ans);
}
three();

setTimeout(function () {
    console.log("sneha Nayak");
}, 2000);
console.log("hello..");

h1 = document.querySelector("h1");
function changeColor(color, delay, nextColorChange) {
    setTimeout(() => {
        h1.style.color = color;
        if (nextColorChange) nextColorChange();
    }, delay);
}

changeColor("red", 1000, () => {
    changeColor("blue", 1000, () => {
        changeColor("pink", 1000, () => {
            changeColor("green", 1000);
        })
    })
});


