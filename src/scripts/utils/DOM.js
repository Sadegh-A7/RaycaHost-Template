// ====================== DOM REFERENCES ======================

export const DOM = {
    // Preloader
    preloader: document.getElementById("preloader"),

    // Header & Menu
    openMenuBtn: document.querySelector(".open-menu__btn"),
    closeMenuBtn: document.querySelector(".mobile-menu__header .mobile-menu__btn"),
    mobileMenu: document.querySelector(".mobile-menu"),
    overlay: document.querySelector(".overlay"),
    header: document.querySelector(".header"),

    // Server Plans
    locationBtns: document.querySelectorAll('.location__btn'),
    plansLoading: document.getElementById('plans-loading'),
    allPlans: document.querySelectorAll('.plans__wrapper'),

    // Slider
    slider: document.querySelector(".modern-slider"),

    // Domain Inputs
    // domainInput: document.querySelector(".domain__input"),
    domainSearchInput: document.querySelector(".domain-search__input"),

    // FAQ
    faqQuestions: document.querySelectorAll('.faq-question'),

    // Share
    copyLinkBtn: document.querySelector('.share-btn.copy-link'),

    // Contact Form
    messageTextarea: document.getElementById('message'),
    charCount: document.getElementById('charCount')
};