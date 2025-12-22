import { createNavigationContainerRef, StackActions } from '@react-navigation/native';
import { RootStackParamList } from '@types';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const navigate = (name: keyof RootStackParamList, params?: any) => {
    if (navigationRef.isReady()) {
        // @ts-ignore - Type assertion needed for dynamic navigation
        navigationRef.navigate(name, params);
    } else if (__DEV__) {
        console.warn('[Navigation] Attempted to navigate before navigation is ready');
    }
};

export const goBack = () => {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
        navigationRef.goBack();
    }
};

export const push = (name: keyof RootStackParamList, params?: any) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.push(name as string, params));
    }
};

export const replace = (name: keyof RootStackParamList, params?: any) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.replace(name as string, params));
    }
};

export const reset = (routeName: keyof RootStackParamList) => {
    if (navigationRef.isReady()) {
        navigationRef.reset({
            index: 0,
            routes: [{ name: routeName as string }],
        });
    }
};

export const getCurrentRoute = () => {
    if (navigationRef.isReady()) {
        return navigationRef.getCurrentRoute();
    }
    return undefined;
};

export const isNavigationReady = () => {
    return navigationRef.isReady();
};
