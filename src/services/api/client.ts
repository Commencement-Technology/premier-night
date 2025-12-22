import axios from 'axios';
import { PUBLIC_TMDB_API_KEY, PUBLIC_TMDB_BASE_URL } from '@env';
import { API_CONFIG } from './config';
import {
    requestInterceptor,
    requestErrorInterceptor,
    responseInterceptor,
    responseErrorInterceptor,
} from './interceptors';

const apiClient = axios.create({
    baseURL: PUBLIC_TMDB_BASE_URL,
    timeout: API_CONFIG.timeout,
    params: {
        api_key: PUBLIC_TMDB_API_KEY,
    },
});

apiClient.interceptors.request.use(
    requestInterceptor,
    requestErrorInterceptor
);

apiClient.interceptors.response.use(
    responseInterceptor,
    responseErrorInterceptor
);

export default apiClient;
