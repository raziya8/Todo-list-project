const inputBox = document.getElementById("input-box");
const listContainer=document.getElementById("list-container");
const taskCounter =document.getElementById("task-counter");
function addTask(){
    if(inputBox.value.trim() === ''){
        alert("you must write something !");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    inputBox.focus();
    saveData();
    updateCounter();
}
    listContainer.addEventListener("click", function(e)
    {
     
     if (e.target.tagName === "LI"){
    (e.target.classList.toggle("checked"));
    saveData();
    updateCounter();
    }
    else if (e.target.tagName === "SPAN"){
    e.target.parentElement.remove();
    saveData();
    updateCounter();
}

},false);

function saveData()
{
localStorage.setItem("data", listContainer.innerHTML);
}
function showTask(){
listContainer.innerHTML=localStorage.getItem("data") ||"" ;
updateCounter();
}
showTask();
inputBox.addEventListener("keypress",function(e){
    if (e.key==="Enter"){
        addTask();
    }
})
function updateCounter(){
    const totalTasks =listContainer.querySelectorAll("li").length;
    const completedTasks=
    listContainer.querySelectorAll("li.checked").length;
    taskCounter.innerHTML =
   `Total Tasks : ${totalTasks} | Completed : ${completedTasks}`;

}