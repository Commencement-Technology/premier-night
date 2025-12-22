import { AxiosError } from 'axios';

export interface APIError {
    message: string;
    status?: number;
    code?: string;
    isNetworkError: boolean;
    isTimeout: boolean;
    isServerError: boolean;
    isClientError: boolean;
}

export const transformError = (error: AxiosError): APIError => {
    if (!error.response) {
        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
            return {
                message: 'Request timed out. Please check your connection and try again.',
                code: error.code,
                isNetworkError: false,
                isTimeout: true,
                isServerError: false,
                isClientError: false,
            };
        }

        return {
            message: 'Network error. Please check your internet connection.',
            code: error.code,
            isNetworkError: true,
            isTimeout: false,
            isServerError: false,
            isClientError: false,
        };
    }

    const status = error.response.status;

    if (status >= 500) {
        return {
            message: 'Server error. Please try again later.',
            status,
            isNetworkError: false,
            isTimeout: false,
            isServerError: true,
            isClientError: false,
        };
    }

    if (status >= 400) {
        const messages: Record<number, string> = {
            400: 'Invalid request. Please try again.',
            401: 'Authentication failed. Please check your API key.',
            403: 'Access forbidden.',
            404: 'Resource not found.',
            429: 'Too many requests. Please wait a moment.',
        };

        return {
            message: messages[status] || 'Request failed. Please try again.',
            status,
            isNetworkError: false,
            isTimeout: false,
            isServerError: false,
            isClientError: true,
        };
    }

    return {
        message: 'An unexpected error occurred.',
        status,
        isNetworkError: false,
        isTimeout: false,
        isServerError: false,
        isClientError: false,
    };
};
