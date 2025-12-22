import { InternalAxiosRequestConfig } from 'axios';
import { logger, generateRequestId } from './logger';

export const requestInterceptor = (config: InternalAxiosRequestConfig) => {
    const requestId = generateRequestId();
    config.headers.set('X-Request-ID', requestId);

    (config as any).metadata = {
        startTime: Date.now(),
        requestId,
    };

    // Log request in development
    logger.request(config.method || 'GET', config.url || '', requestId);

    return config;
};

export const requestErrorInterceptor = (error: any) => {
    return Promise.reject(error);
};
