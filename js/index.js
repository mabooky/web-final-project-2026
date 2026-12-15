AOS.init({
    duration: 800,
    once: true,
});

new Swiper('.gallery__slider', {
    loop: true,
    centeredSlides: true,
    grabCursor: true,
    spaceBetween: 16,
    slidesPerView: 1.4,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 2.2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});
