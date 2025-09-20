let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

btn.addEventListener("click", function() {
    let item = document.createElement("li");
    item.innerText = input.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");

    item.appendChild(delbtn);
    ul.appendChild(item);
    input.value="";
});
const student =
{
    name: "SNEHA",
    age: 40,
    city: "mumbai",
    skills: ["html","css","js"]

};
student["name"];
student["age"];
console.log(student);

let num = Math.random();
console.log(num);

Math.floor(Math.random()*10)+1;
console.log(num);


