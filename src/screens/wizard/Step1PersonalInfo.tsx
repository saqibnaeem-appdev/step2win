import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useWizardStore } from '@/store/useWizardStore';
import { FluidProgressBar } from '@/components/FluidProgressBar';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '@/theme/colors';

export const Step1PersonalInfo = () => {
  const formData = useWizardStore(state => state.formData);
  const updateFormData = useWizardStore(state => state.updateFormData);
  const goToNextStep = useWizardStore(state => state.goToNextStep);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleNext = () => {
    const newErrors: typeof errors = {};
    if (!formData.firstName) newErrors.firstName = 'First Name is required';
    if (!formData.lastName) newErrors.lastName = 'Last Name is required';

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!formData.dob || !dateRegex.test(formData.dob)) {
      newErrors.dob = 'Valid DOB required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    goToNextStep();
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || new Date();

    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (event.type === 'set' || Platform.OS === 'ios') {
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getDate()).padStart(2, '0');
      updateFormData({ dob: `${year}-${month}-${day}` });
      setErrors(e => ({ ...e, dob: undefined }));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <FluidProgressBar currentStep={0} totalSteps={3} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.stepTitle}>Step 1</Text>
            <Text style={styles.title}>Personal Information</Text>
            <Text style={styles.subtitle}>Let's get to know you better</Text>
          </View>

          <Input
            label="First Name"
            placeholder="John"
            value={formData.firstName}
            onChangeText={t => {
              updateFormData({ firstName: t });
              setErrors(e => ({ ...e, firstName: undefined }));
            }}
            error={errors.firstName}
          />

          <Input
            label="Last Name"
            placeholder="Doe"
            value={formData.lastName}
            onChangeText={t => {
              updateFormData({ lastName: t });
              setErrors(e => ({ ...e, lastName: undefined }));
            }}
            error={errors.lastName}
          />

          <View style={styles.dateContainer}>
            <Text style={styles.label}>Date of Birth</Text>
            <TouchableOpacity
              style={[styles.dateButton, errors.dob ? styles.inputError : null]}
              onPress={() => setShowDatePicker(true)}
            >
              <Text
                style={[styles.dateText, !formData.dob && styles.placeholder]}
              >
                {formData.dob || 'YYYY-MM-DD'}
              </Text>
            </TouchableOpacity>
            {errors.dob && <Text style={styles.errorText}>{errors.dob}</Text>}
          </View>

          {showDatePicker &&
            (Platform.OS === 'ios' ? (
              <Modal transparent animationType="fade" visible={showDatePicker}>
                <View style={styles.iosModalOverlay}>
                  <View style={styles.iosPickerContainer}>
                    <View style={styles.iosHeader}>
                      <TouchableOpacity
                        onPress={() => setShowDatePicker(false)}
                      >
                        <Text style={styles.iosDoneText}>Done</Text>
                      </TouchableOpacity>
                    </View>
                    <DateTimePicker
                      testID="dateTimePicker"
                      value={formData.dob ? new Date(formData.dob) : new Date()}
                      mode="date"
                      display="spinner"
                      onChange={onDateChange}
                      maximumDate={new Date()}
                    />
                  </View>
                </View>
              </Modal>
            ) : (
              <DateTimePicker
                testID="dateTimePicker"
                value={formData.dob ? new Date(formData.dob) : new Date()}
                mode="date"
                display="default"
                onChange={onDateChange}
                maximumDate={new Date()}
              />
            ))}

          <Button
            title="Next Step"
            onPress={handleNext}
            style={styles.button}
          />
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
  button: {
    marginTop: 24,
  },
  dateContainer: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  dateButton: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  dateText: {
    fontSize: 16,
    color: colors.text,
  },
  placeholder: {
    color: colors.placeholder,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: colors.error,
  },
  iosModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  iosPickerContainer: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 24,
  },
  iosHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iosDoneText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
