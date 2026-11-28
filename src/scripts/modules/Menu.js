// ====================== MENU MODULE ======================

import { DOM } from '../utils/DOM.js';
import { Utils } from '../utils/Utils.js';
// import { ScrollLock } from './ScrollLock.js';
import { SCROLL_THRESHOLD } from '../constants/constants.js';

export const Menu = {
    isAnimating: false,
    currentOpenMenu: null,
    currentOpenIcon: null,

    init() {
        if (!DOM.mobileMenu || !DOM.openMenuBtn) return;

        this.bindEvents();
        this.initSubMenus();
    },

    bindEvents() {
        if (DOM.openMenuBtn) {
            DOM.openMenuBtn.addEventListener("click", () => this.openMenu());
        }
        if (DOM.closeMenuBtn) {
            DOM.closeMenuBtn.addEventListener("click", () => this.closeMenu());
        }
        document.addEventListener("click", (e) => this.handleOutsideClick(e));

        // Scroll behavior for header
        let lastScroll = 0;
        const handleScroll = () => {
            if (!DOM.header || !DOM.mobileMenu) return;

            if (DOM.mobileMenu.classList.contains("menu-open")) return;

            const currentScroll = Utils.getScrollY();
            if (currentScroll > lastScroll && currentScroll > SCROLL_THRESHOLD) {
                Utils.addClasses(DOM.header, "hide");
            } else {
                Utils.removeClasses(DOM.header, "hide");
            }
            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll);
    },

    openMenu() {
        Utils.addClasses(DOM.mobileMenu, "menu-open");
        Utils.addClasses(DOM.overlay, "enable-overlay");
        ScrollLock.lock();
    },

    closeMenu() {
        Utils.removeClasses(DOM.mobileMenu, "menu-open");
        Utils.removeClasses(DOM.overlay, "enable-overlay");
        this.closeAllSubMenus();
        ScrollLock.unlock();
    },

    handleOutsideClick(e) {
        if (!DOM.mobileMenu || !DOM.openMenuBtn) return;

        if (!DOM.mobileMenu.contains(e.target) && !DOM.openMenuBtn.contains(e.target)) {
            this.closeMenu();
        }
    },

    initSubMenus() {
        if (!DOM.mobileMenu) return;

        const handleMenuClick = (e) => {
            const menuLink = e.target.closest(".mobile-menu__link");
            if (!menuLink) return;

            const menuItem = menuLink.parentElement;
            const subMenu = menuItem.querySelector(".mobile-sub-menu");
            const icon = menuLink.querySelector(".mobile-chevron-icon");

            if (!subMenu) return;

            e.preventDefault();

            if (this.currentOpenMenu === menuItem && subMenu.classList.contains("show")) {
                subMenu.classList.remove("show");
                if (icon) {
                    icon.classList.remove("rotate");
                }
                this.currentOpenMenu = null;
                this.currentOpenIcon = null;
                return;
            }

            if (this.currentOpenMenu && this.currentOpenMenu !== menuItem) {
                const prevSubMenu = this.currentOpenMenu.querySelector(".mobile-sub-menu");
                if (prevSubMenu) {
                    prevSubMenu.classList.remove("show");
                }
                if (this.currentOpenIcon) {
                    this.currentOpenIcon.classList.remove("rotate");
                }
            }

            subMenu.classList.add("show");
            if (icon) {
                icon.classList.add("rotate");
            }

            this.currentOpenMenu = menuItem;
            this.currentOpenIcon = icon;
        };

        DOM.mobileMenu.addEventListener("click", handleMenuClick);
    },

    closeAllSubMenus() {
        document.querySelectorAll(".mobile-sub-menu").forEach(menu => {
            menu.classList.remove("show");
        });

        document.querySelectorAll(".mobile-chevron-icon").forEach(icon => {
            icon.classList.remove("rotate");
        });

        this.currentOpenMenu = null;
        this.currentOpenIcon = null;
    }
};