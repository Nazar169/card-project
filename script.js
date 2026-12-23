const button = document.querySelector('.card-button');
const title = document.querySelector('.card-title');

let count = 0;

button.addEventListener('click', function () {
    count = count + 1;
    title.textContent = 'Кількість кліків: ' + count;
});