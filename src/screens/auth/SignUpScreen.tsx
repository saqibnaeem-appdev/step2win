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
import { useAuthStore } from '@/store/useAuthStore';
import { useWizardStore } from '@/store/useWizardStore';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import {
  isValidEmail,
  isValidPassword,
  isValidPhone,
} from '@/utils/validation';
import { colors } from '@/theme/colors';

export const SignUpScreen = () => {
  const login = useAuthStore(state => state.login);
  const updateWizardData = useWizardStore(state => state.updateFormData);
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSignUp = () => {
    const newErrors: typeof errors = {};
    if (username.length < 3)
      newErrors.username = 'Username must be at least 3 chars';
    if (!isValidEmail(email)) newErrors.email = 'Invalid email address';
    if (!isValidPhone(phone)) newErrors.phone = 'Invalid Pakistan phone number';
    if (!isValidPassword(password))
      newErrors.password = 'Password must be at least 8 chars';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Pre-fill Wizard Store
    updateWizardData({ firstName: username });

    // Login Auth Store
    login({ username, email });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join us to unlock exclusive offers
          </Text>

          <Input
            label="Username"
            placeholder="johndoe"
            value={username}
            onChangeText={t => {
              setUsername(t);
              setErrors(e => ({ ...e, username: undefined }));
            }}
            error={errors.username}
          />

          <Input
            label="Email"
            placeholder="john@example.com"
            value={email}
            onChangeText={t => {
              setEmail(t);
              setErrors(e => ({ ...e, email: undefined }));
            }}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="Mobile Phone"
            placeholder="03001234567"
            value={phone}
            onChangeText={t => {
              setPhone(t);
              setErrors(e => ({ ...e, phone: undefined }));
            }}
            error={errors.phone}
            keyboardType="phone-pad"
          />

          <Input
            label="Password"
            placeholder="********"
            value={password}
            onChangeText={t => {
              setPassword(t);
              setErrors(e => ({ ...e, password: undefined }));
            }}
            error={errors.password}
            secureTextEntry
          />

          <Button
            title="Sign Up"
            onPress={handleSignUp}
            style={styles.button}
          />

          <Button
            title="Already have an account? Login"
            variant="secondary"
            onPress={() => navigation.goBack()}
            style={styles.secondaryButton}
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
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 32,
  },
  button: {
    marginTop: 24,
  },
  secondaryButton: {
    marginTop: 16,
    marginBottom: 24,
  },
});
