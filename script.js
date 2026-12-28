let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
let currentFilter="all";
function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}
function addTask(){
let input=document.getElementById("task-input");
let date=document.getElementById("task-date");
let text=input.value.trim();
if(text===""){
alert("Please enter a task!");
return;
}
let task={
id:Date.now(),
text:text,
date:date.value,
completed:false
};
tasks.push(task);
input.value="";
date.value="";
saveTasks();
displayTasks();
}
function displayTasks(){
let list=document.getElementById("task-list");
let empty=document.getElementById("empty-message");
list.innerHTML="";
let filtered=tasks.filter(task=>{
if(currentFilter==="pending")return !task.completed;
if(currentFilter==="completed")return task.completed;
return true;
});
empty.style.display=filtered.length===0?"block":"none";
filtered.forEach(task=>{
let li=document.createElement("li");
li.className="task-item";
if(task.completed)li.classList.add("completed");
let info=document.createElement("div");
info.className="task-info";
let title=document.createElement("p");
title.textContent=task.text;
let date=document.createElement("small");
date.textContent=task.date?"Due: "+new Date(task.date).toLocaleString():"No date set";
info.appendChild(title);
info.appendChild(date);
let actions=document.createElement("div");
actions.className="task-actions";
let complete=document.createElement("button");
complete.textContent=task.completed?"Undo":"Done";
complete.onclick=()=>toggleTask(task.id);
let edit=document.createElement("button");
edit.textContent="Edit";
edit.className="edit-btn";
edit.onclick=()=>editTask(task.id);
let del=document.createElement("button");
del.textContent="Delete";
del.className="delete-btn";
del.onclick=()=>deleteTask(task.id);
actions.appendChild(complete);
actions.appendChild(edit);
actions.appendChild(del);
li.appendChild(info);
li.appendChild(actions);
list.appendChild(li);
});
}
function toggleTask(id){
tasks=tasks.map(task=>{
if(task.id===id){
task.completed=!task.completed;
}
return task;
});
saveTasks();
displayTasks();
}
function editTask(id){
let task=tasks.find(task=>task.id===id);
let updated=prompt("Edit your task:",task.text);
if(updated===null)return;
if(updated.trim()===""){
alert("Task cannot be empty!");
return;
}
task.text=updated.trim();
saveTasks();
displayTasks();
}
function deleteTask(id){
if(confirm("Are you sure you want to delete this task?")){
tasks=tasks.filter(task=>task.id!==id);
saveTasks();
displayTasks();
}
}
function showTasks(filter){
currentFilter=filter;
displayTasks();
}
displayTasks();
