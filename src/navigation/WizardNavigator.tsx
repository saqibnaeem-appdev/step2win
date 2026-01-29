import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useWizardStore } from '@/store/useWizardStore';
import { Step1PersonalInfo } from '../screens/wizard/Step1PersonalInfo';
import { Step2IncomeDetails } from '../screens/wizard/Step2IncomeDetails';
import { Step3Preferences } from '../screens/wizard/Step3Preferences';
import { ResultScreen } from '../screens/wizard/ResultScreen';
import { useNavigation } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export const WizardNavigator = () => {
  const currentStep = useWizardStore(state => state.currentStep);
  const navigation = useNavigation<any>();

  // Programmatic navigation based on currentStep from store
  useEffect(() => {
    const stepRoutes = ['Step1', 'Step2', 'Step3', 'Result'];
    const targetRoute = stepRoutes[currentStep];

    if (targetRoute) {
      navigation.navigate(targetRoute);
    }
  }, [currentStep, navigation]);

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Step1" component={Step1PersonalInfo} />
      <Stack.Screen name="Step2" component={Step2IncomeDetails} />
      <Stack.Screen name="Step3" component={Step3Preferences} />
      <Stack.Screen name="Result" component={ResultScreen} />
    </Stack.Navigator>
  );
};
