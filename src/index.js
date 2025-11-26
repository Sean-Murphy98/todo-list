import './styles.css';
import { add, compareAsc, format } from "date-fns";
import { Task } from './classes/tasks.js';
import { Project, ProjectList } from './classes/projects.js';
import { displayAllProjects } from './display/displayProjects.js';

function createDefaultProject() {
    const defaultProject = new Project("My Project");
    return defaultProject;
}
// Initial Setup
const setup = (() => {
    const projectList = new ProjectList();
    if (projectList.projects.length === 0) {
        console.log("No projects found, creating default project.");
        let currentProject = createDefaultProject();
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
})();

