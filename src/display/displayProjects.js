export function displayProjects(projectList) {
    const projectDiv = document.getElementById('projectList');
    for (const project in projectList) {
        const projectBtn = document.createElement('button');
        projectBtn.textContent = projectList[project].name;
        projectBtn.classList.add('project-button');
        projectDiv.appendChild(projectBtn);
    }
}
