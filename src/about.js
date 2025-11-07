import aboutImage from './arches.jpg';
const aboutCreation = () => {
    const app = document.getElementById('content');
    let heading = document.createElement('h1');
    heading.textContent = "McDonald's";
    let image = document.createElement('img');
    image.src = aboutImage;
    let description = document.createElement('p');
    description.textContent = "C'mon man, you already know what it is!";
    app.appendChild(heading);
    app.appendChild(image);
    app.appendChild(description);
}

export { aboutCreation };