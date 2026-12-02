import { TextInput, View, Text, TouchableOpacity, ScrollView, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Link } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { styles } from '../../../styles/formStyles';
import { signInSchema } from '../../../lib/schemas';
import { useAuth } from '../../../lib/auth';


export default function SignIn() {

  const { control, handleSubmit, formState: { errors, isValid } } = useForm({
    resolver: zodResolver(signInSchema),
    mode: 'onChange', // check the rules as the user types
    defaultValues: { email: '', password: '' },
  });
  const [focused, setFocused] = useState('');
  const { signIn } = useAuth();

  // Signing in switches the app to the tabs automatically (see src/app/_layout.tsx).
  const onSubmit = (data: { email: string; password: string }) => {
    signIn(data.email);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Sign In</Text>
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
          <TouchableOpacity style={[styles.button, styles.primaryButton, !isValid && styles.disabledButton]} onPress={() => handleSubmit(onSubmit)()} disabled={!isValid}>
            <Text style={styles.buttonText}>Sign in</Text>
          </TouchableOpacity>
          <View style={styles.footer}>
            <Link href="/signUp" replace>
              <Text style={styles.footerText}>Don&apos;t have an account? Sign up</Text>
            </Link>
          </View>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}



