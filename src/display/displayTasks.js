export function displayAllTasks(taskList) {
    const tasksContainerDiv = document.getElementById('task-container');
    tasksContainerDiv.innerHTML = ''; // Clear existing projects
    for (const task in taskList) {
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task');
        const title = document.createElement('h4');
        title.textContent = taskList[task].name;
        const description = document.createElement('p');
        description.textContent = taskList[task].description;
        const dueDate = document.createElement('p');
        dueDate.textContent = `Due Date: ${taskList[task].dueDate}`;
        const priority = document.createElement('p');
        priority.textContent = `Priority: ${taskList[task].priority}`;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = "X";
        bookDiv.setAttribute("id", book.id)
        deleteButton.classList.add("delete")
        deleteButton.addEventListener("click", () =>{
            deleteById(bookDiv.id)
        })

        taskDiv.appendChild(title);
        tasksContainerDiv.appendChild(taskDiv);
    }
}
