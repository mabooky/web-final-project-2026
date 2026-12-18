const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const successModal = document.querySelector('#success-modal');
const successModalConfirm = successModal.querySelector('.success-modal__confirm');

const visitDatePicker = flatpickr('#visit-date', {
    locale: 'ko',
    enableTime: true,
    time_24hr: true,
    dateFormat: 'Y-m-d H:i',
    minDate: 'today',
    minTime: '09:00',
    maxTime: '19:00',
    minuteIncrement: 30,
    disable: [(date) => date.getDay() === 2],
    disableMobile: true,
});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(0\d{1,2}-\d{3,4}-\d{4}|0\d{9,10})$/;

function showError(input, message) {
    const field = input.closest('.field');

    field.classList.add('field--error');
    field.querySelector('.field__feedback').textContent = message;
    input.setAttribute('aria-invalid', 'true');
}

function clearError(input) {
    const field = input.closest('.field');

    field.classList.remove('field--error');
    field.querySelector('.field__feedback').textContent = '';
    input.removeAttribute('aria-invalid');
}

function validateName() {
    if (nameInput.value.trim() === '') {
        showError(nameInput, '이름을 입력해 주세요.');
        return false;
    }

    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();

    if (value === '') {
        showError(emailInput, '이메일을 입력해 주세요.');
        return false;
    }

    if (!emailRegex.test(value)) {
        showError(emailInput, '올바른 이메일 주소를 입력해 주세요.');
        return false;
    }

    return true;
}

function validatePhone() {
    const value = phoneInput.value.trim();

    if (value === '') {
        showError(phoneInput, '연락처를 입력해 주세요.');
        return false;
    }

    if (!phoneRegex.test(value)) {
        showError(phoneInput, '올바른 연락처를 입력해 주세요. (예: 010-1234-5678)');
        return false;
    }

    return true;
}

function openSubmitSuccessModal() {
    openModal(successModal);
}

successModalConfirm.addEventListener('click', () => closeModal(successModal));

// input 변경 시 오류 상태 제거
[nameInput, emailInput, phoneInput].forEach((input) => {
    input.addEventListener('input', () => clearError(input));
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // 실제 전송 없이 화면에서 마무리하기 위해 이벤트 가로채기 수행

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();

    if (!isNameValid) {
        nameInput.focus();
        return;
    }

    if (!isEmailValid) {
        emailInput.focus();
        return;
    }

    if (!isPhoneValid) {
        phoneInput.focus();
        return;
    }

    contactForm.reset();
    visitDatePicker.clear();
    openSubmitSuccessModal();
});
