export class Project {
    constructor(name) {
        this.name = name;
        this.tasks = [];
    } 
    addTask(task) {
        this.tasks.push(task);
    }
    deleteTask(taskName) {    
        this.tasks = this.tasks.filter(task => task.name !== taskName);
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