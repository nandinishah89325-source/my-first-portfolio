let name="Nandini";
let age="20";
let favouriteColor="Purple";
let favouriteGroup="BTS";
let leaderofGroup="Namjoon";

console.log(name);
console.log(age);
console.log(favouriteColor);
console.log(favouriteGroup);
console.log(leaderofGroup);

const favouriteFood="kimchi";
console.log(favouriteFood);
let color="purple";
color="pink";
console.log(color);

let studentName="Nandini";
let studentAge=20;
let isLearning=true;

console.log(studentName);
console.log(studentAge);
console.log(isLearning);

let a=10;
let b=5;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

console.log(10+20);
console.log(10>5);
console.log(10<5);
console.log(10===10);
console.log(10===5);
console.log(15>20);

let x=10;
let y="10";
console.log(x===y);
console.log(10=="10");

console.log(5!=10);
console.log(5!=="5");

console.log(10!==10);
console.log(10!="10");

console.log(10>5&&20>10);

console.log(10<5||20>10);

console.log(!(10>5));

console.log(10>5&&10<20);
console.log(10<5||10>5);
console.log(!(10==10));

let stage=20;
if (stage>=18){
    console.log("Yor are an adult");
}


let umar=17;
if(umar>=18){
    console.log("Eligible");
} else{
    console.log("Not eligible");
}
let marks=95;
if(marks>=90){
    console.log("A");
}else if (marks >=75){
    console.log("B");
}else{
    console.log("C");
}

let number=8;
if(number %2==0){
    console.log("Even");
} else{
    console.log("odd");
}
let no=7;
if(no>10){
    console.log("Big");
}else if(no>5){
    console.log("Medium");
}else{
    console.log("Small");
}

let ayu=20;
let hasID=true;
if(ayu>=18&&hasID==true){
    console.log("Allowed");
}else{
    console.log("Not allowed");
} 

let nage=20;
let asID=true;

if(age>=18){
    if(asID==true){
        console.log("Welcome!");
    }
}
let sage=16;
if(sage>=18){
    if(age<25){
        console.log("Young adult");
    }
}else{
    console.log("To young");
}

let num=10;

if (num>5){
    if(num<5){
        console.log("Hello");
    }else{
        console.log("World");
    }
}else{
    console.log("Bye");
}

let n=20
if(n>10){
    if(n>15){
        console.log("Apple");
    }else{
        console.log("Mango");
    }
}else{
    console.log("Banana");
}

let day=2;
switch (day){
    case 1:
    console.log("Monday");
    break;
    case 2:
    console.log("Tuesday");
    break;
    case 3:
    console.log("Wednesday");
    break;
    default:
    console.log("Invalid day");


}

let fruit=2;
switch (fruit){
    case 1:
        console.log("apple");
        break;
        case 2:
            console.log("mango");
            break;
            case 3:
                console.log("banana");
                break;
                default:
                    console.log("unknown");
}


let coluor=2;
switch (coluor){
    case 1:
        console.log("red");
        break;
        case 2:
            console.log("blue");
            break;
            case 3:
                console.log("green");
}
for(let i=1;i<=7;i++){
    console.log(i);
}
for(let i=1;i<=3;i++){
    console.log("hi");
}

for(let i=5;i>=1;i--){
    console.log(i);
}
for(let i=1;i<=5;i++){
    if(i==3){
        console.log("hello");
    }else{
        console.log(i);
    }
}



let i=1;
do{
    console.log(i);
    i+=2;
}while(i<=6);

function greet(){
    console.log("FRIEND");
    console.log("Welcome to javaScript!");
}

greet()

function Myintroduction(){
    console.log("i am learning a javascript.");
    console.log("i want to become a frontend developer");
}
Myintroduction();

function greet(name) {
    console.log("Hello" + name);
}
greet("Aaradhya");
greet("BTS");
greet("Developer");

function div(a, b) {
    return a / b;
}

let result = div(50, 20);

console.log(result);

const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 4));
console.log(multiply(10, 3));

let songs = ["Still With You", "Dynamite", "Spring Day", "Butter"];

console.log(songs);
console.log(songs[0]);
console.log(songs[1]);
console.log(songs.length);

let student = {
    name: "nandini shah",
    age: 20,
    course: "B.Tech CSE",
    goal: "Frontend Developer"
};

console.log(student);
console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.goal);

let products = [
    {
        name: "washing machine",
        price: 50000
    },
    {
        name: "Mobile",
        price: 20000
    },
    {
        name: "Headphones",
        price: 2000
    }
];

console.log(products);
console.log(products[0].name);
console.log(products[1].price);
console.log(products[2].name);

let heading = document.getElementById("mainHeading");

heading.textContent = "Welcome to My Website!";

let button = document.getElementById("changeButton");

button.addEventListener("click", function() {
    document.getElementById("mainHeading").textContent = "You clicked the button!";
});
let colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function() {
    document.body.style.backgroundColor = "#E1BEE7";
});

let message = document.getElementById("myMessage");

let hideButton = document.getElementById("hideButton");
let showButton = document.getElementById("showButton");

hideButton.addEventListener("click", function() {
    message.style.display = "none";
});

showButton.addEventListener("click", function() {
    message.style.display = "block";
});

let submitButton = document.getElementById("submitButton");

submitButton.addEventListener("click", function() {

    let name = document.getElementById("userName").value;

    if (name === "") {
        document.getElementById("output").innerText =
            "Please enter your name!";
    } 
    else {
        document.getElementById("output").innerText =
            "Hello " + name + "! Welcome to my website.";
    }

});

let addButton = document.getElementById("addButton");

addButton.addEventListener("click", function() {
    let number1 = Number(document.getElementById("num1").value);
    let number2 = Number(document.getElementById("num2").value);

    let sum = number1 + number2;

    document.getElementById("result").innerText = "Answer: " + sum;
});

// Get HTML elements
const calculatorNum1 = document.getElementById("num1");
const calculatorNum2 = document.getElementById("num2");
const calculatorResult = document.getElementById("result");

// Addition
document.getElementById("addButton").addEventListener("click", function() {

    let a = Number(calculatorNum1.value);
    let b = Number(calculatorNum2.value);

    calculatorResult.innerText = "Answer: " + (a + b);

});

// Subtraction
document.getElementById("subtractButton").addEventListener("click", function() {

    let a = Number(calculatorNum1.value);
    let b = Number(calculatorNum2.value);

    calculatorResult.innerText = "Answer: " + (a - b);

});

// Multiplication
document.getElementById("multiplyButton").addEventListener("click", function() {

    let a = Number(calculatorNum1.value);
    let b = Number(calculatorNum2.value);

    calculatorResult.innerText = "Answer: " + (a * b);

});

// Division
document.getElementById("divideButton").addEventListener("click", function() {

    let a = Number(calculatorNum1.value);
    let b = Number(calculatorNum2.value);

    if (b === 0) {
        calculatorResult.innerText = "Cannot divide by zero!";
    } else {
        calculatorResult.innerText = "Answer: " + (a / b);
    }

});

let skills = ["HTML", "CSS", "JavaScript", "React","GitHub"];

let skillsList = document.getElementById("skillsList");


// Function to create a skill with Delete button
function addSkillToPage(skill) {

    let listItem = document.createElement("li");

    listItem.textContent = skill + " ";

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        listItem.remove();
    });

    listItem.appendChild(deleteButton);

    skillsList.appendChild(listItem);
}


// Display existing skills
skills.forEach(function(skill) {
    addSkillToPage(skill);
});


// Add new skills
let addSkillButton = document.getElementById("addSkillButton");

addSkillButton.addEventListener("click", function() {

    let newSkill = document.getElementById("newSkill").value.trim();

    if (newSkill === "") {
        alert("Please enter a skill!");
    } else {

        addSkillToPage(newSkill);

        document.getElementById("newSkill").value = "";
    }

});
// To-Do List App

let taskInput = document.getElementById("taskInput");

let addTaskButton = document.getElementById("addTaskButton");

let taskList = document.getElementById("taskList");


addTaskButton.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task!");

    } else {

        let listItem = document.createElement("li");

        let checkbox = document.createElement("input");

checkbox.type = "checkbox";

checkbox.addEventListener("change", function() {

    if (checkbox.checked) {
        listItem.style.textDecoration = "line-through";
    } else {
        listItem.style.textDecoration = "none";
    }

});

listItem.appendChild(checkbox);

let taskText = document.createElement("span");

taskText.textContent = task;
let deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function() {
    listItem.remove();
});

listItem.appendChild(deleteButton);
listItem.appendChild(taskText);

        taskList.appendChild(listItem);

        taskInput.value = "";

    }

});
