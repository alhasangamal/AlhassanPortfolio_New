/**
 * Analytics utility for tracking events
 * Currently set up for Google Analytics 4, but can be adapted for other providers
 */

interface EventParams {
    [key: string]: any;
}

/**
 * Track custom events
 * @param eventName - Name of the event to track
 * @param params - Additional parameters for the event
 */
export const trackEvent = (eventName: string, params?: EventParams) => {
    if (typeof window === 'undefined') return;

    // Google Analytics 4
    if (typeof window.gtag !== 'undefined') {
        window.gtag('event', eventName, params);
    }

    // Console log in development
    if (import.meta.env.MODE !== 'production') {
        console.log('📊 Analytics Event:', eventName, params);
    }
};

/**
 * Track page views
 * @param path - Page path
 * @param title - Page title
 */
export const trackPageView = (path: string, title?: string) => {
    if (typeof window === 'undefined') return;

    if (typeof window.gtag !== 'undefined') {
        window.gtag('config', 'GA_MEASUREMENT_ID', {
            page_path: path,
            page_title: title,
        });
    }
};

/**
 * Track button clicks
 * @param buttonName - Name/label of the button
 */
export const trackButtonClick = (buttonName: string) => {
    trackEvent('button_click', {
        button_name: buttonName,
    });
};

/**
 * Track form submissions
 * @param formName - Name of the form
 * @param success - Whether submission was successful
 */
export const trackFormSubmission = (formName: string, success: boolean) => {
    trackEvent('form_submission', {
        form_name: formName,
        success,
    });
};

/**
 * Track errors
 * @param errorMessage - Error message
 * @param errorStack - Error stack trace (optional)
 */
export const trackError = (errorMessage: string, errorStack?: string) => {
    trackEvent('error', {
        error_message: errorMessage,
        error_stack: errorStack,
    });
};

// Extend Window interface for TypeScript
declare global {
    interface Window {
        gtag?: (...args: any[]) => void;
    }
}

export default {
    trackEvent,
    trackPageView,
    trackButtonClick,
    trackFormSubmission,
    trackError,
};
