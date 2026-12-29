// Daymark task list: add, complete, remove, and persist tasks.
const result=document.getElementById("result");
// safeText: prevents user-entered text from being interpreted as HTML.
const safeText=(value)=>{return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");};
let tasks=JSON.parse(localStorage.getItem("daymark-tasks")||"[]");
// saveTasks: handles one focused part of the application.
const saveTasks=()=>{localStorage.setItem("daymark-tasks",JSON.stringify(tasks));};
// showTasks: handles one focused part of the application.
const showTasks=()=>{if(tasks.length===0){result.innerHTML="Your list is clear. Add the first task above.";return;}let output="";for(let i=0;i<tasks.length;i++){let label=tasks[i].done?"<s>"+safeText(tasks[i].text)+"</s>":safeText(tasks[i].text);output+='<div class="task-row">'+(i+1)+'. '+label+' <button onclick="toggleTask('+i+')">Done</button><button onclick="removeTask('+i+')">Remove</button></div>';}result.innerHTML=output;};
// addTask: handles one focused part of the application.
const addTask=()=>{const field=document.getElementById("entry");const value=field.value.trim();if(value===""){result.innerHTML="Write a task before adding it.";return;}tasks.push({text:value,done:false});field.value="";saveTasks();showTasks();};
// toggleTask: handles one focused part of the application.
const toggleTask=(index)=>{tasks[index].done=!tasks[index].done;saveTasks();showTasks();};
// removeTask: handles one focused part of the application.
const removeTask=(index)=>{tasks.splice(index,1);saveTasks();showTasks();};
document.getElementById("controls").innerHTML='<input id="entry" placeholder="What needs doing?" onkeydown="if(event.key===\'Enter\'){addTask()}"><button onclick="addTask()">Add task</button>';
showTasks();