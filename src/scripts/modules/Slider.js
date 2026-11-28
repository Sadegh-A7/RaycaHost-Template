// ====================== SLIDER MODULE ======================

import { DOM } from '../utils/DOM.js';
import { TIMING, SWIPE_THRESHOLD } from '../constants/constants.js';

export const Slider = {
    currentSlide: 0,
    slideInterval: null,
    slides: [],
    dots: [],
    dotsContainer: null,

    init() {
        if (!DOM.slider) return;

        this.slides = document.querySelectorAll(".slide");
        this.dotsContainer = document.querySelector(".slider-dots");

        if (!this.slides.length || !this.dotsContainer) return;

        this.createDots();
        this.bindEvents();
        this.startAutoPlay();
    },

    createDots() {
        this.slides.forEach((slide, index) => {
            const dot = document.createElement("span");
            if (index === 0) dot.classList.add("active-dot");
            this.dotsContainer.appendChild(dot);

            dot.addEventListener("click", () => this.goToSlide(index));
        });

        this.dots = this.dotsContainer.querySelectorAll("span");
    },

    goToSlide(n) {
        this.slides.forEach(s => s.classList.remove("active"));
        this.dots.forEach(d => d.classList.remove("active-dot"));

        this.slides[n].classList.add("active");
        this.dots[n].classList.add("active-dot");

        this.currentSlide = n;
    },

    startAutoPlay() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
        }

        this.slideInterval = setInterval(() => {
            this.currentSlide++;
            if (this.currentSlide >= this.slides.length) this.currentSlide = 0;
            this.goToSlide(this.currentSlide);
        }, TIMING.sliderInterval);
    },

    bindEvents() {
        let startX = 0;
        let endX = 0;

        const handleTouchStart = (e) => {
            startX = e.touches[0].clientX;
        };

        const handleTouchEnd = (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
        };

        DOM.slider.addEventListener("touchstart", handleTouchStart);
        DOM.slider.addEventListener("touchend", handleTouchEnd);
    },

    handleSwipe(startX, endX) {
        const distance = endX - startX;

        if (distance > SWIPE_THRESHOLD) {
            this.currentSlide = this.currentSlide <= 0 ? this.slides.length - 1 : this.currentSlide - 1;
            this.goToSlide(this.currentSlide);
        } else if (distance < -SWIPE_THRESHOLD) {
            this.currentSlide = this.currentSlide >= this.slides.length - 1 ? 0 : this.currentSlide + 1;
            this.goToSlide(this.currentSlide);
        }
    },

    destroy() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
};