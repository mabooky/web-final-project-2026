/* ---------------------------------- 다크 모드 --------------------------------- */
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

/* --------------------------------- GNB 메뉴 --------------------------------- */
/** @type {HTMLButtonElement} */
const menuButton = document.querySelector('.header__menu-button');
const nav = document.querySelector('nav');
const anchors = nav.querySelectorAll('a');

menuButton.addEventListener('click', () => {
    nav.toggleAttribute('data-opened');
});

for (const anchor of anchors) anchor.addEventListener('click', () => {
    if (nav.hasAttribute('data-opened')) nav.toggleAttribute('data-opened');
})

/* ----------------------------------- 모달 ----------------------------------- */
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
