function addTask(){

let input=document.getElementById("taskInput");

let task=input.value.trim();

if(task===""){
    alert("Please enter a task.");
    return;
}

let li=document.createElement("li");

let span=document.createElement("span");

span.textContent=task;

span.onclick=function(){
    span.classList.toggle("completed");
};

let del=document.createElement("button");

del.textContent="Delete";

del.onclick=function(){
    li.remove();
};

li.appendChild(span);

li.appendChild(del);

document.getElementById("taskList").appendChild(li);

input.value="";

}

const form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();
let email=document.getElementById("email").value.trim();
let phone=document.getElementById("phone").value.trim();
let message=document.getElementById("message").value.trim();

if(name===""||email===""||phone===""||message===""){
    alert("Please fill in all fields.");
    return;
}

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){
    alert("Please enter a valid email address.");
    return;
}

let phonePattern=/^[0-9]+$/;

if(!phonePattern.test(phone)){
    alert("Phone number should contain digits only.");
    return;
}

alert("Message sent successfully!");

form.reset();

});

}