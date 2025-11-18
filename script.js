const counter = document.querySelector('.counter');
const loadingBarFront = document.querySelector('.loading_bar_front');

let number = 0;

updateNumber();

function updateNumber() {

    counter.textContent = number + '%';
    loadingBarFront.style.width = number + '%';
    number++;

    if (number < 101) {
        setTimeout(updateNumber, 15);
    }
}










