// ====================== PRELOADER MODULE ======================

import { DOM } from '../utils/DOM.js';
import { Utils } from '../utils/Utils.js';
import { TIMING } from '../constants/constants.js';

export const Preloader = {
    init() {
        if (!DOM.preloader) return;

        const handleLoad = () => {
            setTimeout(() => {
                Utils.addClasses(DOM.preloader, "hide");
            }, TIMING.preloaderHideDelay);

            setTimeout(() => {
                DOM.preloader.remove();
            }, TIMING.preloaderRemoveDelay);
        };

        window.addEventListener("load", handleLoad);
    }
};