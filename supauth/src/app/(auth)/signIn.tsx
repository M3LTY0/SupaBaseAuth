import {
  TextInput,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Link } from "expo-router";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { styles } from "../../../styles/formStyles";
import { signInSchema, signInInput } from "../../../schemas/schemas";
import { supabase } from "../../../lib/supabase";
import { friendlyAuthError } from "../../../lib/authErrors";

export default function SignIn() {
  const [serverError, setServerError] = useState("");
  const [focused, setFocused] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<signInInput>({
    resolver: zodResolver(signInSchema),
    mode: "onChange", // check the rules as the user types
    defaultValues: { email: "", password: "" },
  });

  // Signing in switches the app to the tabs automatically (see src/app/_layout.tsx).
  const onSignIn: SubmitHandler<signInInput> = async (data) => {
    setServerError("");
    try {
      const { error } = await supabase.auth.signInWithPassword(data);
      if (error) {
        setServerError(friendlyAuthError(error));
      }
    } catch (error) {
      // e.g. no internet connection: show a message instead of crashing.
      setServerError(friendlyAuthError(error));
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Sign In</Text>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Email</Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    focused === "email" && styles.inputFocused,
                    errors.email && styles.inputError,
                  ]}
                  placeholder="Email"
                  value={value}
                  onChangeText={onChange}
                  onFocus={() => setFocused("email")}
                  onBlur={() => {
                    setFocused("");
                    onBlur();
                  }}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              )}
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email.message}</Text>
            )}
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Password</Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    focused === "password" && styles.inputFocused,
                    errors.password && styles.inputError,
                  ]}
                  placeholder="Password"
                  value={value}
                  onChangeText={onChange}
                  onFocus={() => setFocused("password")}
                  onBlur={() => {
                    setFocused("");
                    onBlur();
                  }}
                  secureTextEntry={true}
                  autoCapitalize="none"
                />
              )}
            />
            {errors.password && (
              <Text style={styles.errorText}>{errors.password.message}</Text>

            )}
          </View>
          <TouchableOpacity
            style={[
              styles.button,
              styles.primaryButton,
              (!isValid || isSubmitting) && styles.disabledButton,
            ]}
            onPress={() => handleSubmit(onSignIn)()}
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Sign in</Text>
            )}
          </TouchableOpacity>
          {serverError !== "" && (
            <Text style={styles.errorText}>{serverError}</Text>
          )}
          <View style={styles.footer}>
            <Link href="/signUp" replace>
              <Text style={styles.footerText}>
                Don&apos;t have an account? Sign up
              </Text>
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
