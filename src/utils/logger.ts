// Development logger utility
// Only logs in development mode to keep production clean

const isDev = import.meta.env.MODE !== 'production';

export const logger = {
    log: (...args: any[]) => {
        if (isDev) {
            console.log(...args);
        }
    },

    error: (...args: any[]) => {
        if (isDev) {
            console.error(...args);
        }
        // TODO: In production, send to error tracking service (e.g., Sentry)
    },

    warn: (...args: any[]) => {
        if (isDev) {
            console.warn(...args);
        }
    },

    info: (...args: any[]) => {
        if (isDev) {
            console.info(...args);
        }
    }
};

export default logger;
