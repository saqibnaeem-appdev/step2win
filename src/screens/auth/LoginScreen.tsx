import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useAuthStore } from '@/store/useAuthStore';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import { isValidEmail } from '@/utils/validation';
import { colors } from '@/theme/colors';

export const LoginScreen = () => {
  const login = useAuthStore(state => state.login);
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  const handleLogin = () => {
    const newErrors: typeof errors = {};
    if (!isValidEmail(email)) newErrors.email = 'Invalid email address';
    if (!password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    login({ email });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.form}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <Input
            label="Email"
            placeholder="enter@email.com"
            value={email}
            onChangeText={text => {
              setEmail(text);
              setErrors(e => ({ ...e, email: undefined }));
            }}
            error={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Input
            label="Password"
            placeholder="********"
            value={password}
            onChangeText={text => {
              setPassword(text);
              setErrors(e => ({ ...e, password: undefined }));
            }}
            secureTextEntry
            error={errors.password}
          />

          <Button title="Login" onPress={handleLogin} style={styles.button} />

          <Button
            title="Create an Account"
            variant="secondary"
            onPress={() => navigation.navigate('SignUp')}
            style={styles.secondaryButton}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  form: {
    width: '100%',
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
    marginTop: 16,
  },
  secondaryButton: {
    marginTop: 12,
  },
});
