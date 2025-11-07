import restaurantImage from './restaurant.jpg';
const contentCreation = () => {
    const app = document.getElementById('content');
    let heading = document.createElement('h1');
    heading.textContent = "Look how great our restaurant is!";
    let image = document.createElement('img');
    image.src = restaurantImage;
    let description = document.createElement('p');
    description.textContent = "We have the best food in town. Come visit us for an unforgettable dining experience!";
    app.appendChild(heading);
    app.appendChild(image);
    app.appendChild(description);
}

export { contentCreation };