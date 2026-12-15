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

let lastFocusedElement = null;

function openModal(modal) {
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden'; // 임시로 본문 스크롤 방지 처리
    modal.querySelector('.mul-modal__close').focus();
}

function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

document.querySelectorAll('.mul-modal').forEach((modal) => {
    modal.querySelector('.mul-modal__overlay').addEventListener('click', () => closeModal(modal));
    modal.querySelector('.mul-modal__close').addEventListener('click', () => closeModal(modal));
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }

    document.querySelectorAll('.mul-modal:not([hidden])').forEach((modal) => closeModal(modal));
});
