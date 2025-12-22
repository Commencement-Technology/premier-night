import React, { useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Home, Bookmark } from 'lucide-react-native';
import { HomeScreen, WatchlistScreen } from '@screens';
import { TabParamList } from '@types';
import { getTabScreenOptions } from './config/screenOptions';
import { useWatchlistStore, selectWatchlistCount } from '@store/watchlistStore';

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator = () => {
    const insets = useSafeAreaInsets();
    const watchlistCount = useWatchlistStore(selectWatchlistCount);

    const screenOptions = useMemo(
        () => getTabScreenOptions(insets.bottom),
        [insets.bottom]
    );

    const homeIcon = useMemo(
        () => ({ color, size }: { color: string; size: number }) => (
            <Home color={color} size={size} strokeWidth={2} />
        ),
        []
    );

    const watchlistIcon = useMemo(
        () => ({ color, size }: { color: string; size: number }) => (
            <Bookmark color={color} size={size} strokeWidth={2} />
        ),
        []
    );

    return (
        <Tab.Navigator screenOptions={screenOptions}>
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: homeIcon,
                }}
            />
            <Tab.Screen
                name="Watchlist"
                component={WatchlistScreen}
                options={{
                    tabBarLabel: 'Saved',
                    tabBarIcon: watchlistIcon,
                    tabBarBadge: watchlistCount > 0 ? watchlistCount : undefined,
                }}
            />
        </Tab.Navigator>
    );
};
