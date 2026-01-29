import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { AuthNavigator } from './AuthNavigator';
import { WizardNavigator } from './WizardNavigator';
import { useAuthStore } from '@/store/useAuthStore';
import { useWizardStore } from '@/store/useWizardStore';
import BootSplash from 'react-native-bootsplash';

export const RootNavigator = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const authHydrated = useAuthStore(state => state._hasHydrated);
  const wizardHydrated = useWizardStore(state => state._hasHydrated);

  const isReady = authHydrated && wizardHydrated;

  useEffect(() => {
    if (isReady) {
      BootSplash.hide({ fade: true });
    }
  }, [isReady]);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <WizardNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};
