// Daymark task list: add, complete, remove, and persist tasks.
const result=document.getElementById("result");
let tasks=JSON.parse(localStorage.getItem("daymark-tasks")||"[]");
const saveTasks=()=>{localStorage.setItem("daymark-tasks",JSON.stringify(tasks));};
const showTasks=()=>{if(tasks.length===0){result.innerHTML="Your list is clear. Add the first task above.";return;}let output="";for(let i=0;i<tasks.length;i++){let label=tasks[i].done?"<s>"+tasks[i].text+"</s>":tasks[i].text;output+='<div class="task-row">'+(i+1)+'. '+label+' <button onclick="toggleTask('+i+')">Done</button><button onclick="removeTask('+i+')">Remove</button></div>';}result.innerHTML=output;};
const addTask=()=>{const field=document.getElementById("entry");const value=field.value.trim();if(value===""){result.innerHTML="Write a task before adding it.";return;}tasks.push({text:value,done:false});field.value="";saveTasks();showTasks();};
const toggleTask=(index)=>{tasks[index].done=!tasks[index].done;saveTasks();showTasks();};
const removeTask=(index)=>{tasks.splice(index,1);saveTasks();showTasks();};
document.getElementById("controls").innerHTML='<input id="entry" placeholder="What needs doing?" onkeydown="if(event.key===\'Enter\'){addTask()}"><button onclick="addTask()">Add task</button>';
showTasks();