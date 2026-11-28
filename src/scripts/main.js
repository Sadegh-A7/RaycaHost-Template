// ====================== MAIN INITIALIZATION ======================

// Import modules
import { Preloader } from './modules/Preloader.js';
import { Menu } from './modules/Menu.js';
// import { ServerPlans } from './modules/ServerPlans.js';
import { Slider } from './modules/Slider.js';
import { TypingAnimation } from './modules/TypingAnimation.js';
// import { FAQ } from './modules/FAQ.js';
// import { Share } from './modules/Share.js';
// import { ContactForm } from './modules/ContactForm.js';

// Configuration for modules
const MODULES_CONFIG = [
    { name: 'Preloader', init: () => Preloader.init() },
    { name: 'Menu', init: () => Menu.init() },
    { name: 'ServerPlans', init: () => ServerPlans.init() },
    { name: 'Slider', init: () => Slider.init() },
    { name: 'TypingAnimation', init: () => TypingAnimation.init() },
    { name: 'FAQ', init: () => FAQ.init() },
    { name: 'Share', init: () => Share.init() },
    { name: 'ContactForm', init: () => ContactForm.init() }
];

// Initialize all modules
document.addEventListener('DOMContentLoaded', () => {
    // console.log('🚀 Initializing modules...');

    MODULES_CONFIG.forEach(module => {
        try {
            module.init();
            // console.log(`✅ ${module.name} initialized`);
        } catch (error) {
            // console.error(`❌ Error initializing ${module.name}:`, error);
        }
    });

    // console.log('✅ All modules initialized!');
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    // Clean up TypingAnimation
    TypingAnimation.destroy();

    // Clean up Slider
    Slider.destroy();

    console.log('🧹 Cleanup completed');
});