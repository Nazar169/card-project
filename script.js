const button = document.querySelector('.card-button');
const title = document.querySelector('.card-title');

button.addEventListener('click', function () {
    title.textContent = 'Завдання розпочато!';
});