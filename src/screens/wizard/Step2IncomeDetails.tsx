import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useWizardStore } from '@/store/useWizardStore';
import { FluidProgressBar } from '@/components/FluidProgressBar';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { Dropdown } from '@/components/Dropdown';
import { colors } from '@/theme/colors';

const EMPLOYMENT_OPTIONS = [
  { label: 'Employed', value: 'employed' },
  { label: 'Self-Employed', value: 'self-employed' },
  { label: 'Unemployed', value: 'unemployed' },
  { label: 'Student', value: 'student' },
  { label: 'Retired', value: 'retired' },
];

export const Step2IncomeDetails = () => {
  const formData = useWizardStore(state => state.formData);
  const updateFormData = useWizardStore(state => state.updateFormData);
  const goToNextStep = useWizardStore(state => state.goToNextStep);
  const goToPreviousStep = useWizardStore(state => state.goToPreviousStep);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleNext = () => {
    const newErrors: typeof errors = {};
    if (!formData.income) newErrors.income = 'Annual Income is required';
    if (!formData.employmentStatus)
      newErrors.employmentStatus = 'Employment Status is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    goToNextStep();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FluidProgressBar currentStep={1} totalSteps={3} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.stepTitle}>Step 2</Text>
            <Text style={styles.title}>Financial Details</Text>
            <Text style={styles.subtitle}>
              Help us tailor the offer for you
            </Text>
          </View>

          <Input
            label="Annual Income"
            placeholder="$50,000"
            value={formData.income}
            onChangeText={t => {
              updateFormData({ income: t });
              setErrors(e => ({ ...e, income: undefined }));
            }}
            error={errors.income}
            keyboardType="numeric"
          />

          <Dropdown
            label="Employment Status"
            value={formData.employmentStatus}
            options={EMPLOYMENT_OPTIONS}
            onSelect={val => {
              updateFormData({ employmentStatus: val });
              setErrors(e => ({ ...e, employmentStatus: undefined }));
            }}
            error={errors.employmentStatus}
          />

          <View style={styles.buttonGroup}>
            <Button
              title="Back"
              variant="secondary"
              onPress={goToPreviousStep}
              style={styles.backButton}
            />
            <Button
              title="Next Step"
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
