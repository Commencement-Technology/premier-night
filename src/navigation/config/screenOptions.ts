import { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { colors } from '@theme';

export const stackScreenOptions: NativeStackNavigationOptions = {
    headerTintColor: colors.light.primary,
    headerTitleStyle: {
        fontWeight: 'bold',
    },
    headerBackTitle: '',
    headerStyle: {
        backgroundColor: colors.light.background,
    },
    contentStyle: {
        backgroundColor: colors.light.background,
    },
    animation: 'slide_from_right',
};

export const getTabScreenOptions = (bottomInset: number): BottomTabNavigationOptions => ({
    headerShown: false,
    tabBarActiveTintColor: colors.light.primary,
    tabBarInactiveTintColor: colors.light.textSecondary,
    tabBarShowLabel: true,
    tabBarHideOnKeyboard: true,
    tabBarStyle: {
        backgroundColor: colors.light.surface,
        borderTopColor: colors.light.border,
        borderTopWidth: 1,
        height: 64 + bottomInset,
        paddingBottom: bottomInset + 10,
        paddingTop: 10,
        elevation: 0,
        shadowOpacity: 0,
    },
    tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
        marginTop: 2,
    },
});
