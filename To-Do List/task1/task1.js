let button = document.getElementById("addTaskButton");
let totalTasks = document.getElementById("taskCount");
let completedTasks = document.getElementById("completedCount");

function addTask() {
    
    let taskText = taskInput.value.trim(); 
    
    
    function updatecounter() {
        
        if (totalTasks) {
        let count = taskList.children.length;
        totalTasks.textContent = count;
        }
        if (completedTasks) {
        let completedCount = taskList.querySelectorAll("input[type='checkbox']:checked").length;
        completedTasks.textContent = completedCount;
        }
        
    }



    if (taskText !== "") {
        let taskList = document.getElementById("taskList");
        let newTask = document.createElement("li");
        let checkbox = document.createElement("input");
        let deletebtn = document.createElement("button");

        newTask.textContent = taskText;
        taskList.appendChild(newTask);
        taskInput.value = ""; 
        
        checkbox.type = "checkbox";
        newTask.prepend(checkbox);
        
         deletebtn.textContent = "Delete";
         newTask.appendChild(deletebtn);
         deletebtn.addEventListener("click", function() {
                taskList.removeChild(newTask);
                    updatecounter();
            });

           
        checkbox.addEventListener("change", function() {
            if (checkbox.checked) {
                newTask.style.textDecoration = "line-through";
                newTask.style.color = "gray";
            }
                else {
                    newTask.style.textDecoration = "none";
                    newTask.style.color = "black";
                }
            updatecounter();
        });
    } else {
        alert("Please enter a task.");
    }

    updatecounter();

}
button.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
 