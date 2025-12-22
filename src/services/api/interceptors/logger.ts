import { API_CONFIG } from '../config';

const isDev = __DEV__;

export const logger = {
    request: (method: string, url: string, requestId: string) => {
        if (isDev && API_CONFIG.logging.logRequests) {
            console.log(`[API Request ${requestId}] ${method.toUpperCase()} ${url}`);
        }
    },

    response: (requestId: string, status: number, duration: number) => {
        if (isDev && API_CONFIG.logging.logResponses) {
            console.log(`[API Response ${requestId}] ${status} (${duration}ms)`);
        }
    },

    error: (requestId: string, error: any) => {
        if (API_CONFIG.logging.logErrors) {
            const message = error.response
                ? `${error.response.status} - ${error.response.statusText}`
                : error.message || 'Unknown error';

            if (isDev) {
                console.error(`[API Error ${requestId}]`, message, error);
            } else {
                console.error(`[API Error ${requestId}]`, message);
            }
        }
    },
};

export const generateRequestId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
