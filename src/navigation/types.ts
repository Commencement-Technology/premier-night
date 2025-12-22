import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from '@types';

export type RootStackNavigationProp<T extends keyof RootStackParamList> =
    NativeStackNavigationProp<RootStackParamList, T>;

export type RootStackRouteProp<T extends keyof RootStackParamList> =
    RouteProp<RootStackParamList, T>;

export type TabNavigationProp<T extends keyof TabParamList> =
    BottomTabNavigationProp<TabParamList, T>;

export type TabRouteProp<T extends keyof TabParamList> =
    RouteProp<TabParamList, T>;

export interface NavigationState {
    isReady: boolean;
    currentRoute?: string;
}
