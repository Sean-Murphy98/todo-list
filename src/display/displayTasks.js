export function displayAllTasks(taskList) {
    const tasksContainerDiv = document.getElementById('tasksContainer');
    tasksContainerDiv.innerHTML = ''; // Clear existing projects
    for (var i = 0; i < taskList.length; i++) {
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task');
        const title = document.createElement('h3');
        title.textContent = taskList[i].name;
        const description = document.createElement('p');
        description.textContent = taskList[i].description;
        const dueDate = document.createElement('p');
        dueDate.textContent = `Due Date: ${taskList[i].dueDate}`;
        const priority = document.createElement('p');
        priority.textContent = `Priority: ${taskList[i].priority}`;
        const deleteButton = document.createElement('button');
        deleteButton.textContent = "X";
        taskDiv.setAttribute("id", taskList[i].id);
        deleteButton.classList.add("delete")
        taskDiv.appendChild(title);
        taskDiv.appendChild(description);
        taskDiv.appendChild(dueDate);
        taskDiv.appendChild(priority);
        taskDiv.appendChild(deleteButton);
        tasksContainerDiv.appendChild(taskDiv);
    }
}
