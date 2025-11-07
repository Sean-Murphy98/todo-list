import foodImage from './bigmac.jpg';
const menuCreation = () => {
    const app = document.getElementById('content');
    let heading = document.createElement('h1');
    heading.textContent = "THE BIG MAC";
    let image = document.createElement('img');
    image.src = foodImage;
    let description = document.createElement('p');
    description.textContent = "Perhaps the world's most famous burger. Tasty and affordable!";
    app.appendChild(heading);
    app.appendChild(image);
    app.appendChild(description);
}

export { menuCreation };