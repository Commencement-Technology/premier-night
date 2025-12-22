import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import ErrorBoundary from 'react-native-error-boundary';
import { RootNavigator } from '@navigation/RootNavigator';
import { ErrorFallback } from '@components';
import { queryClient } from './src/services/api/queryClient';
import { colors } from '@theme';

const errorHandler = (error: Error, stackTrace: string) => {
  if (__DEV__) {
    console.error('[ErrorBoundary] Caught error:', error, stackTrace);
  } else {
    console.error('[ErrorBoundary]', error.message);
  }
};

const App = () => {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} onError={errorHandler}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <StatusBar barStyle="light-content" backgroundColor={colors.light.background} />
        <QueryClientProvider client={queryClient}>
          <RootNavigator />
        </QueryClientProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
};

export default App;
