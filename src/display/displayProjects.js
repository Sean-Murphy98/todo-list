export function displayAllProjects(projectList) {
    const projectDiv = document.getElementById('projectList');
    projectDiv.innerHTML = ''; // Clear existing projects
    for (const project in projectList) {
        const projectBtn = document.createElement('button');
        projectBtn.textContent = projectList[project].name;
        projectBtn.classList.add('project-button');
        projectDiv.appendChild(projectBtn);
    }
}
