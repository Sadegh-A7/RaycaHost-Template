// ====================== UTILITY FUNCTIONS ======================

export const Utils = {
    delay: ms => new Promise(resolve => setTimeout(resolve, ms)),

    toggleClasses: (element, ...classes) => {
        if (!element) return;
        classes.forEach(cls => element.classList.toggle(cls));
    },

    removeClasses: (element, ...classes) => {
        if (!element) return;
        classes.forEach(cls => element.classList.remove(cls));
    },

    addClasses: (element, ...classes) => {
        if (!element) return;
        classes.forEach(cls => element.classList.add(cls));
    },

    // Fallback for clipboard copy
    copyToClipboardFallback: (text) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            return successful;
        } catch (err) {
            console.error('Fallback copy failed:', err);
            document.body.removeChild(textArea);
            return false;
        }
    },

    getScrollY: () => window.scrollY || document.documentElement.scrollTop
};