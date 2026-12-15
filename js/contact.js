const contactForm = document.querySelector('#contact-form');
const successModal = document.querySelector('#success-modal');
const successModalConfirm = successModal.querySelector('.success-modal__confirm');

function openSubmitSuccessModal() {
    openModal(successModal);
}

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    openSubmitSuccessModal();
});

successModalConfirm.addEventListener('click', () => closeModal(successModal));
