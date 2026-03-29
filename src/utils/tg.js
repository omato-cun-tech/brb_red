// Using Vite's environment variables (must start with VITE_)
export const ADMIN_ID = Number(import.meta.env.VITE_ADMIN_ID) || 0;

export const getWebApp = () => window.Telegram?.WebApp;

export const getUser = () => getWebApp()?.initDataUnsafe?.user;

export const getCustomSlots = () => {
    try {
        return JSON.parse(localStorage.getItem('brbr_slots') || '{}');
    } catch (e) {
        return {};
    }
};

export const saveCustomSlots = (slots) => {
    localStorage.setItem('brbr_slots', JSON.stringify(slots));
};
