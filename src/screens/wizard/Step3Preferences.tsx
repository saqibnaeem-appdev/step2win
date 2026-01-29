import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  SafeAreaView,
  Switch,
} from 'react-native';
import { useWizardStore } from '@/store/useWizardStore';
import { FluidProgressBar } from '@/components/FluidProgressBar';
import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import { colors } from '@/theme/colors';

const NOTIFICATION_OPTIONS = [
  { label: 'Email', value: 'email' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push Notification', value: 'push' },
  { label: 'None', value: 'none' },
];

export const Step3Preferences = () => {
  const formData = useWizardStore(state => state.formData);
  const updateFormData = useWizardStore(state => state.updateFormData);
  const goToNextStep = useWizardStore(state => state.goToNextStep);
  const goToPreviousStep = useWizardStore(state => state.goToPreviousStep);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleNext = () => {
    const newErrors: typeof errors = {};
    if (!formData.notificationPreference)
      newErrors.notificationPreference = 'Please specify a preference';
    if (!formData.agreedToTerms)
      newErrors.agreedToTerms = 'You must agree to the terms';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    goToNextStep();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FluidProgressBar currentStep={2} totalSteps={3} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.stepTitle}>Step 3</Text>
            <Text style={styles.title}>Preferences</Text>
            <Text style={styles.subtitle}>Final touches</Text>
          </View>

          <Dropdown
            label="Notification Preference"
            value={formData.notificationPreference}
            options={NOTIFICATION_OPTIONS}
            onSelect={val => {
              updateFormData({ notificationPreference: val });
              setErrors(e => ({ ...e, notificationPreference: undefined }));
            }}
            error={errors.notificationPreference}
          />

          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>
              I agree to the Terms and Conditions
            </Text>
            <Switch
              value={formData.agreedToTerms}
              onValueChange={val => {
                updateFormData({ agreedToTerms: val });
                setErrors(e => ({ ...e, agreedToTerms: undefined }));
              }}
            />
          </View>
          {errors.agreedToTerms && (
            <Text style={styles.errorText}>{errors.agreedToTerms}</Text>
          )}

          <View style={styles.buttonGroup}>
            <Button
              title="Back"
              variant="secondary"
              onPress={goToPreviousStep}
              style={styles.backButton}
            />
            <Button
              title="Unlock Offer"
              onPress={handleNext}
              style={styles.nextButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    marginBottom: 32,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  switchLabel: {
    fontSize: 16,
    color: colors.text,
    flex: 1,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: -8,
    marginBottom: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    marginTop: 24,
    justifyContent: 'space-between',
  },
  backButton: {
    width: '30%',
  },
  nextButton: {
    width: '65%',
  },
});
