export const API_CONFIG = {
    timeout: 10000,

    retry: {
        maxRetries: 3,
        retryDelay: 1000,
        retryableStatuses: [408, 429, 500, 502, 503, 504],
        retryableErrors: ['ECONNABORTED', 'ETIMEDOUT', 'ENOTFOUND', 'ENETUNREACH'],
    },

    rateLimit: {
        maxRequests: 40,
        perMilliseconds: 10000,
    },

    logging: {
        enabled: __DEV__,
        logRequests: __DEV__,
        logResponses: __DEV__,
        logErrors: true,
    },
};

export const getRetryDelay = (retryCount: number): number => {
    return API_CONFIG.retry.retryDelay * Math.pow(2, retryCount);
};

export const shouldRetry = (error: any, retryCount: number): boolean => {
    if (retryCount >= API_CONFIG.retry.maxRetries) {
        return false;
    }

    if (error.response?.status) {
        return API_CONFIG.retry.retryableStatuses.includes(error.response.status);
    }

    if (error.code) {
        return API_CONFIG.retry.retryableErrors.includes(error.code);
    }

    return false;
};
