import './styles.css';
import { compareAsc, format } from "date-fns";
import { Task } from './classes/tasks.js';
import { Project, ProjectList } from './classes/projects.js';
import { displayProjects } from './display/displayProjects.js';

function createDefaultProject() {
    const defaultProject = new Project("My Project");
    return defaultProject;
}
// Initial Setup
const setup = (() => {
    const projectList = new ProjectList();
    let currentProject = createDefaultProject();
    projectList.addProject(currentProject);
    displayProjects(projectList.projects);
})();