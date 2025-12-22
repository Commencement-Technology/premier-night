import React, { useCallback, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { DetailScreen } from '@screens';
import { RootStackParamList } from '@types';
import { TabNavigator } from './TabNavigator';
import { navigationRef } from './utils';
import { linking } from './config/linking';
import { navigationTheme } from './config/theme';
import { stackScreenOptions } from './config/screenOptions';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
    const [isNavigationReady, setIsNavigationReady] = useState(false);

    const handleNavigationReady = useCallback(() => {
        setIsNavigationReady(true);
        if (__DEV__) {
            console.log('[Navigation] Ready');
        }
    }, []);

    const handleNavigationStateChange = useCallback(() => {
        if (__DEV__ && isNavigationReady) {
            const currentRoute = navigationRef.getCurrentRoute();
            console.log('[Navigation] Current route:', currentRoute?.name);
        }
    }, [isNavigationReady]);

    return (
        <NavigationContainer
            ref={navigationRef}
            theme={navigationTheme}
            linking={linking}
            onReady={handleNavigationReady}
            onStateChange={handleNavigationStateChange}
        >
            <Stack.Navigator screenOptions={stackScreenOptions}>
                <Stack.Screen
                    name="Home"
                    component={TabNavigator}
                    options={{
                        headerShown: false,
                    }}
                />
                <Stack.Screen
                    name="Detail"
                    component={DetailScreen}
                    options={{
                        headerShown: false,
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
