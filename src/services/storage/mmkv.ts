import { createMMKV } from 'react-native-mmkv';
export const mmkv = createMMKV();

export const mmkvStorage = {
    setItem: (name: string, value: string) => {
        mmkv.set(name, value);
    },
    getItem: (name: string) => {
        const value = mmkv.getString(name);
        return value ?? null;
    },
    removeItem: (name: string) => {
        mmkv.remove(name);
    },
};
