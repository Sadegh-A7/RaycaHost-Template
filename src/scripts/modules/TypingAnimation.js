// ====================== TYPING ANIMATION MODULE ======================

import { DOM } from '../utils/DOM.js';
import { TEXTS, TIMING } from '../constants/constants.js';

export const TypingAnimation = {
    texts: TEXTS.typing,
    typingSpeed: TIMING.typingSpeed,
    eraseSpeed: TIMING.eraseSpeed,
    pauseDuration: TIMING.pauseDuration,
    intervals: new Map(),

    init() {
        [ DOM.domainSearchInput].forEach(input => {
            if (input) this.animateInput(input);
        });
    },

    animateInput(inputElement) {
        let textIndex = 0;
        let charIndex = 0;
        let isErasing = false;
        let animationId = null;

        const animate = () => {
            const currentText = this.texts[textIndex];

            if (!isErasing) {
                if (charIndex < currentText.length) {
                    inputElement.placeholder += currentText.charAt(charIndex);
                    charIndex++;
                    animationId = setTimeout(animate, this.typingSpeed);
                } else {
                    isErasing = true;
                    animationId = setTimeout(animate, this.pauseDuration);
                }
            } else {
                if (charIndex > 0) {
                    inputElement.placeholder = inputElement.placeholder.slice(0, -1);
                    charIndex--;
                    animationId = setTimeout(animate, this.eraseSpeed);
                } else {
                    isErasing = false;
                    textIndex = (textIndex + 1) % this.texts.length;
                    animationId = setTimeout(animate, this.typingSpeed);
                }
            }
        };

        this.intervals.set(inputElement, animationId);

        const handleLoad = () => {
            if (animationId) {
                clearTimeout(animationId);
            }
            inputElement.placeholder = "";
            animate();
        };

        window.addEventListener("load", handleLoad);
    },

    stopAnimation(inputElement) {
        const animationId = this.intervals.get(inputElement);
        if (animationId) {
            clearTimeout(animationId);
            this.intervals.delete(inputElement);
        }
    },

    destroy() {
        this.intervals.forEach((id) => {
            clearTimeout(id);
        });
        this.intervals.clear();
    }
};