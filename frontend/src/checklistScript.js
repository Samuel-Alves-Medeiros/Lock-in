const form = document.getElementById("taskForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (!text){
      return;  
    };

    const placeholder = document.getElementById("empty");

    try{
        const response = await fetch("http://127.0.0.1:5000/tasks", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: "include",
        body: JSON.stringify({
            task: text
        })
    })
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.erro || "Erro ao cadastrar tarefa");
        }

        renderTask({
            id: result.task_id,
            task: text,
            checked: false
        })

        updateTaskCountPost()

        input.value = ""
        input.focus();

    }catch (error) {
        console.error(error);
        
    }

});



const API_URL = "http://127.0.0.1:5000";

const taskList = document.getElementById("taskList");

function showEmptyState() {
    if (taskList.querySelector(".task")) {
        return;
    }

    const placeholder = document.createElement("p");

    placeholder.id = "empty";
    placeholder.innerText = "Adicione uma tarefa para começar *";
    taskList.appendChild(placeholder)
}

function renderTask(taskData) {
    const task = document.createElement("div");
    task.classList.add("task");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    checkBox.checked = Boolean(taskData.checked);

    const label = document.createElement("label");
    label.innerText = taskData.task;

    const deleteTask = document.createElement("button");
    deleteTask.type = "button";
    deleteTask.classList.add("delete-task")
    deleteTask.innerText = "🗑️";

    checkBox.addEventListener("change", async () => {
        const checked = checkBox.checked;

        label.classList.toggle("completed", checked);
       
        try {
            const response = await fetch(`${API_URL}/tasks/${taskData.id}`, {
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({checked})
            })
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.erro);
            }
        } catch (erro) {
            console.error(erro);
            
            checkBox.checked = !checked;
            label.classList.toggle("completed", !checked);

        }

    }); 
    
    deleteTask.addEventListener("click", async () => {
        try {
            const response = await fetch(`${API_URL}/tasks/${taskData.id}`, {
                method: "DELETE",
                credentials: "include"
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.erro);
            }
            task.remove();
            updateTaskCountDelete();
            showEmptyState();
        } catch (error) {
            console.error(error);
        }
    });

    const placeholder = document.getElementById("empty");

    if(placeholder) {
        placeholder.remove();
    }

    task.append(checkBox, label, deleteTask);
    taskList.appendChild(task)
}

function updateTaskCountGet(taskList) {
    let taskCount = document.getElementById("taskCount")
    
    taskCount.textContent = taskList.length;

}

function updateTaskCountPost() {
    let taskCount = document.getElementById("taskCount")

    taskCount.textContent = parseInt(taskCount.textContent) + 1
}

function updateTaskCountDelete() {
    let taskCount = document.getElementById("taskCount")

    taskCount.textContent = parseInt(taskCount.textContent) - 1
}


async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method : "GET", 
            credentials: "include"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.erro || "Erro ao carregar tarefas.");
        }
        taskList.replaceChildren();

        if (result.tasks.length == 0) {
            showEmptyState();
            return;
        }

        updateTaskCountGet(result.tasks)

        result.tasks.forEach(task => {
            renderTask(task)
        });
    } catch (error) {
        console.error(error)
    }
    
}
