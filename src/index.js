import { contentCreation } from "./indexcontent";
import { menuCreation } from "./menu";
import { aboutCreation } from "./about";
import './styles.css';
alert("Wow!")
document.addEventListener('DOMContentLoaded', () => {
    contentCreation();
    const navButtons = document.querySelectorAll('.navBtn');
    const container = document.getElementById('content');
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            while (container.hasChildNodes()) {
                container.removeChild(container.firstChild);
            }
            if (button.id === 'menu-btn') {
                menuCreation();
            }
            else if (button.id === 'home-btn') {
                contentCreation();
            }
            else if (button.id === 'about-btn') {
                aboutCreation();
            }
        });
    });
});
