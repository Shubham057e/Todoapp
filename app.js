let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        if(currentFilter==="active")
            return !task.completed;

        if(currentFilter==="completed")
            return task.completed;

        return true;

    });

    filtered.forEach(task=>{

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if(task.completed)
            li.classList.add("completed");

        li.innerHTML = `

        <span>${task.text}</span>

        <div class="actions">

        <button class="complete">

        ${task.completed ? "Undo" : "Done"}

        </button>

        <button class="edit">

        Edit

        </button>

        <button class="delete">

        Delete

        </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    taskCount.textContent =
    `Total: ${tasks.length} | Completed: ${
        tasks.filter(t=>t.completed).length
    }`;

}

addBtn.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({

        id:Date.now(),

        text,

        completed:false

    });

    taskInput.value="";

    saveTasks();

    renderTasks();

});

taskInput.addEventListener("keypress",e=>{

    if(e.key==="Enter")
        addBtn.click();

});

taskList.addEventListener("click",e=>{

    const li = e.target.closest("li");

    if(!li) return;

    const id = Number(li.dataset.id);

    const task = tasks.find(t=>t.id===id);

    if(e.target.classList.contains("delete")){

        tasks = tasks.filter(t=>t.id!==id);

    }

    if(e.target.classList.contains("complete")){

        task.completed=!task.completed;

    }

    if(e.target.classList.contains("edit")){

        const newText = prompt("Edit Task",task.text);

        if(newText!==null && newText.trim()!==""){

            task.text=newText.trim();

        }

    }

    saveTasks();

    renderTasks();

});

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

currentFilter = button.dataset.filter;

renderTasks();

});

});

renderTasks();