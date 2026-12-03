import { TextInput, View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Link } from 'expo-router';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { styles } from '../../../styles/formStyles';
import { signUpSchema , signUpInput } from '../../../schemas/schemas';
import { supabase } from '../../../lib/supabase';
import { getAuthErrorMessage } from '../../../lib/authErrors';

export default function SignUp() {
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [focused, setFocused] = useState('');

  const { control, handleSubmit, reset, formState: { errors, isValid, isSubmitting } } = useForm<signUpInput>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange', // check the rules as the user types
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  });

  // If email confirmation is off in Supabase, signing up also signs the user in.
  const onSignUp: SubmitHandler<signUpInput> = async (data) => {
    setServerError("");
    setSuccessMessage("");
    try {
      const { data: result, error } = await supabase.auth.signUp({
        email: data.email.trim(),
        password: data.password,
        options: { data: { full_name: data.fullName.trim() } },
      });

      if (error) {
        setServerError(getAuthErrorMessage(error));
        return;
      }

      if (!result.session) {
        if (result.user && result.user.identities?.length === 0) {
          setServerError(getAuthErrorMessage("User already registered"));
          return;
        }
        reset();
        setSuccessMessage(
          `Account created! We sent a confirmation link to ${data.email.trim()}. ` +
            'Open it, then come back and sign in.'
        );
      }
    } catch (error) {
      setServerError(getAuthErrorMessage(error));
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Full Name</Text>
            <Controller control={control} name="fullName" render={({ field: { onChange, onBlur, value } }) => (
              <TextInput style={[
                styles.input,
                focused === 'fullName' && styles.inputFocused,
                errors.fullName && styles.inputError,
              ]}
                placeholder="Full Name"
                value={value}
                onChangeText={onChange}
                onFocus={() => setFocused('fullName')}
                onBlur={() => { setFocused(''); onBlur(); }} />
            )} />
            {errors.fullName && <Text style={styles.errorText}>{errors.fullName.message}</Text>}
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Email</Text>
            <Controller control={control} name="email" render={({ field: { onChange, onBlur, value } }) => (
              <TextInput style={[
                styles.input,
                focused === 'email' && styles.inputFocused,
                errors.email && styles.inputError,
              ]}
                placeholder="Email"
                value={value}
                onChangeText={onChange}
                onFocus={() => setFocused('email')}
                onBlur={() => { setFocused(''); onBlur(); }}
                autoCapitalize="none"
                keyboardType="email-address" />
            )} />
            {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Password</Text>
            <Controller control={control} name="password" render={({ field: { onChange, onBlur, value } }) => (
              <TextInput style={[
                styles.input,
                focused === 'password' && styles.inputFocused,
                errors.password && styles.inputError,
              ]}
                placeholder="Password"
                value={value}
                onChangeText={onChange}
                onFocus={() => setFocused('password')}
                onBlur={() => { setFocused(''); onBlur(); }}
                secureTextEntry={true}
                autoCapitalize="none"

              />
            )} />
            {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Confirm Password</Text>
            <Controller control={control} name="confirmPassword" render={({ field: { onChange, onBlur, value } }) => (
              <TextInput style={[
                styles.input,
                focused === 'confirmPassword' && styles.inputFocused,
                errors.confirmPassword && styles.inputError,
              ]}
                placeholder="Confirm Password"
                value={value}
                onChangeText={onChange}
                onFocus={() => setFocused('confirmPassword')}
                onBlur={() => { setFocused(''); onBlur(); }}
                autoCapitalize="none"
                secureTextEntry={true} />
            )} />
            {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>}
          </View>
          <TouchableOpacity style={[styles.button, styles.primaryButton, (!isValid || isSubmitting) && styles.disabledButton]} onPress={() => handleSubmit(onSignUp)()} disabled={!isValid || isSubmitting}>
            {isSubmitting && <ActivityIndicator color="#ffffff" style={{ marginRight: 8 }} />}
            <Text style={styles.buttonText}>{isSubmitting ? 'Creating account…' : 'Create Account'}</Text>
          </TouchableOpacity>
          {serverError !== '' && (
            <View style={[styles.errorContainer, { marginTop: 16, marginBottom: 0 }]}>
              <Text style={[styles.errorText, { marginTop: 0 }]}>{serverError}</Text>
            </View>
          )}
          {successMessage !== '' && (
            <View style={[styles.successContainer, { marginTop: 16, marginBottom: 0 }]}>
              <Text style={[styles.successText, { marginTop: 0 }]}>{successMessage}</Text>
            </View>
          )}
          <View style={styles.footer}>
            <Link href="/signIn" replace>
              <Text style={styles.footerText}>Already have an account? Sign in</Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


