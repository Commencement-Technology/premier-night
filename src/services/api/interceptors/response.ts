import { AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { logger } from './logger';
import { transformError } from './error';
import { shouldRetry, getRetryDelay } from '../config';

export const responseInterceptor = (response: AxiosResponse) => {
    const config = response.config as InternalAxiosRequestConfig & { metadata?: any };
    if (config.metadata?.startTime) {
        const duration = Date.now() - config.metadata.startTime;
        const requestId = config.metadata.requestId || 'unknown';
        logger.response(requestId, response.status, duration);
    }

    return response;
};

export const responseErrorInterceptor = async (error: AxiosError) => {
    const config = error.config as (InternalAxiosRequestConfig & {
        metadata?: any;
        _retryCount?: number;
    }) | undefined;

    if (!config) {
        return Promise.reject(error);
    }

    const requestId = config.metadata?.requestId || 'unknown';

    logger.error(requestId, error);

    const apiError = transformError(error);

    const retryCount = config._retryCount || 0;

    if (shouldRetry(error, retryCount)) {
        config._retryCount = retryCount + 1;
        const delay = getRetryDelay(retryCount);

        if (__DEV__) {
            console.log(`[API Retry ${requestId}] Attempt ${config._retryCount} after ${delay}ms`);
        }

        await new Promise<void>(resolve => setTimeout(() => resolve(), delay));

        const axios = require('../client').default;
        return axios(config);
    }

    (error as any).apiError = apiError;

    return Promise.reject(error);
};
