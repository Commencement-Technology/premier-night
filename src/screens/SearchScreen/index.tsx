import React from 'react';
import { View } from 'react-native';
import { Typography } from '@components/Typography';
import { colors } from '@theme';
import { styles } from './styles';

export const SearchScreen = () => {
    return (
        <View style={styles.container}>
            <Typography variant="h2">Search</Typography>
            <Typography variant="body" color={colors.light.textSecondary} style={{ marginTop: 20 }}>
                Coming soon...
            </Typography>
        </View>
    );
};
