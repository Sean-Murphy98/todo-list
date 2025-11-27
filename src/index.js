import './styles.css';
import { add, compareAsc, format } from "date-fns";
import { Task } from './classes/tasks.js';
import { Project, ProjectList } from './classes/projects.js';
import { displayAllProjects } from './display/displayProjects.js';
import { displayAllTasks } from './display/displayTasks.js';

function createDefaultProject() {
    const defaultProject = new Project("My Project");
    return defaultProject;
}

function render(currentProject) {
    displayAllTasks(currentProject.tasks);
    let taskDeletes = document.querySelectorAll(".delete");
    taskDeletes.forEach((taskDelete) => {
        console.log("Adding delete event listener to task delete button");
        taskDelete.addEventListener("click", (event) => {
            handleDeleteTask(event, currentProject);
        });
    });
}
function handleDeleteTask(event, currentProject) {
    console.log("Delete button clicked");
    const taskId = event.target.parentElement.id;
    currentProject.deleteTask(taskId);
    displayAllTasks(currentProject.tasks);
    render(currentProject);
}
// Initial Setup
const setup = (() => {
    const projectList = new ProjectList();
    let currentProject;
    if (projectList.projects.length === 0) {
        console.log("No projects found, creating default project.");
        currentProject = createDefaultProject();
        projectList.addProject(currentProject);
    }
    displayAllProjects(projectList.projects);
    let addBtn = document.getElementById("addBtn");
    let newPrjContainer = document.getElementById("newProjectContainer");
    let projectListHeader = document.getElementById("projectListHeader");
    addBtn.addEventListener("click", () => {
        console.log("Add button clicked");
        // adding project logic here
        newPrjContainer.classList.toggle("active");
        projectListHeader.classList.toggle("active");
    });
    let newPrjForm = document.getElementById("newProject");
    newPrjForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("prjName").value;
        const newProject = new Project(name);
        projectList.addProject(newProject);
        displayAllProjects(projectList.projects);
        newPrjForm.reset();
        newPrjContainer.classList.toggle("active");
        projectListHeader.classList.toggle("active");
    });
    const taskDialog = document.getElementById("taskDialog");
    let newTask = document.getElementById("newTask");
    newTask.addEventListener("click", () => {
        console.log("New Task button clicked");
        // Show task creation form logic here
        taskDialog.showModal();
    });
    let newTaskButton = document.getElementById("confirmAddTaskBtn");
    newTaskButton.addEventListener("click", (event) => {
        event.preventDefault();
        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const dueDate = document.getElementById("dueDate").value;
        const priority = document.getElementById("priority").value;
        const newTask = new Task(title, description, dueDate, priority);
        console.log("Creating new task:", newTask);
        currentProject.addTask(newTask);
        taskDialog.close();
        render(currentProject)
    });
})();
