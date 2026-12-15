const darkModeButton = document.querySelector('.header__dark-mode-button');
const darkModeButtonLabel = document.querySelector('.header__dark-mode-button__label');

darkModeButton.addEventListener('click', () => {
    const changedToDark = document.body.classList.toggle('dark');

    if (changedToDark) {
        darkModeButtonLabel.textContent = '모랫빛 낮 모드';
    } else {
        darkModeButtonLabel.textContent = '밤바다 모드';
    }
});