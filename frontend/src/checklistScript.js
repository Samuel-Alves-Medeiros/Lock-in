const form = document.getElementById("taskForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (!text){
      return;  
    };

    const placeholder = document.getElementById("empty");

    let checked = false

    if (placeholder){
        const deleteResult = await deleteResponse.json()
        placeholder.remove();
    }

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

        // -> Recupera o id da task gerado pelo SQlite 
        const taskId = result.task_id;

        const taskList = document.getElementById("taskList");
        let task = document.createElement("div");
        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        const label = document.createElement("label");
        label.innerText = text;
        const deleteTask = document.createElement("button");
        deleteTask.innerText = "🗑️";

        deleteTask.addEventListener("click", async () => {
            try {
                const deleteResponse = await fetch(`http://127.0.0.1:5000/tasks/${taskId}`, 
                    {
                        method: "DELETE",
                        credentials: "include"
                    }
                );
                const deleteResult = await deleteResponse.json();
                
                if (!deleteResponse.ok) {
                    throw new Error(deleteResult.erro || "Erro ao excluir tarefa");
                }

                task.remove();
                console.log(deleteResult.message);
            } catch (error) {
                console.error(error);

            }
        });
        
        
        checkBox.addEventListener("change", async () =>{

            const checked = checkBox.checked;
            label.classList.toggle("completed", checked);

            try{

                const updateResponse = await fetch(
                    `http://127.0.0.1:5000/tasks/${taskId}`,
                    {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        credentials: "include",
                        body: JSON.stringify({
                            checked: checked
                        })

                    }
                );

                const updateResult = await updateResponse.json();

                if (!updateResponse.ok){
                    throw new Error(
                        updateResult.erro || "Erro ao atualizar tarefa"
                    );
                }
                console.log(updateResult.message)
            } catch (error){
                console.error(error);

                checkBox.checked = !checked;
                label.classList.toggle("completed", !checked)
            } 


        });

        task.append(checkBox, label, deleteTask);
        taskList.appendChild(task);
        input.value = "";
        input.focus();

    } catch (error) {
        console.error(error);

    }

});


