export class Project {
    constructor(name) {
        this.name = name;
        this.tasks = [];
    } 
    addTask(task) {
        this.tasks.push(task);
    }
    deleteTask(taskId) {    
        console.log("Deleting task with ID:", taskId);
        this.tasks = this.tasks.filter(task => task.id !== taskId);
    } 
}

export class ProjectList {
    constructor() {
        this.projects = [];
    }

    addProject(project) {
        this.projects.push(project);
    }

    deleteProject(projectName) {    
        this.projects = this.projects.filter(project => project.name !== projectName);
    }
}