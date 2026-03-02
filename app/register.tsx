import { AppButton, Divider, FormField } from '@/components/ui';
import { Colors, Fonts, Shadow } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import { authService } from '@/services/authService';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  ImageBackground, KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type RegisterForm = {
  email: string;
  password: string;
  confirmPassword: string;
};

function StrengthBar({ password }: { password: string }) {
  const getScore = () => {
    let s = 0;
    if (password.length >= 6) s++;
    if (password.length >= 10) s++;
    if (/[A-Z0-9]/.test(password)) s++;
    if (/[^A-Za-z0-9]/.test(password)) s++;
    return s;
  };

  const score = getScore();
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong 💪'];
  const colors = ['', Colors.red, Colors.amber, Colors.g4, Colors.g1];

  return (
    <View style={sb.wrap}>
      <View style={sb.bars}>
        {[1, 2, 3, 4].map((i) => (
          <View
            key={i}
            style={[sb.bar, i <= score && { backgroundColor: colors[score] }]}
          />
        ))}
      </View>
      {password.length > 0 && (
        <Text style={[sb.label, { color: colors[score] }]}>{labels[score]}</Text>
      )}
    </View>
  );
}

const sb = StyleSheet.create({
  wrap: { marginTop: 6 },
  bars: { flexDirection: 'row', gap: 4 },
  bar: {
    flex: 1, height: 3, borderRadius: 2,
    backgroundColor: Colors.border,
  },
  label: { fontSize: 11, fontFamily: Fonts.semiBold, marginTop: 3 },
});

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setUser } = useUser();
  const [pw, setPw] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const { control, handleSubmit, getValues, formState: { errors } } = useForm<RegisterForm>({
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: RegisterForm) => {
    setIsRegistering(true);
    try {
      await authService.registerEmail(data.email, data.password);
      setUser({ email: data.email });
      router.push('/setup');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <ImageBackground
      source={require('../images/recipe-bg2.png')}
      style={[s.bg, { width: '100%', height: '100%' }]}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(26,61,43,0.88)', 'rgba(45,106,79,0.75)', 'rgba(13,27,18,0.97)']}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={[s.scroll, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 32 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={s.steps}>
            <View style={[s.dot, s.dotActive]} />
            <View style={s.dot} />
          </View>

          <View style={s.brand}>
            <Text style={s.headline}>Create{'\n'}<Text style={s.italic}>Account</Text></Text>
            <Text style={s.sub}>Join thousands of passionate{'\n'}home cooks & chefs.</Text>
          </View>

          <View style={[s.card, Shadow.strong]}>
            <Text style={s.cardTitle}>Get started</Text>
            <Text style={s.cardSub}>It's free and only takes a minute</Text>

            <Controller
              control={control}
              name="email"
              rules={{
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                validate: async (email) => {
                  const isRegistered = await authService.isEmailRegistered(email);
                  return !isRegistered || 'This email is already registered';
                },
              }}
              render={({ field: { onChange, value } }) => (
                <FormField
                  label="Email Address" icon="📧"
                  placeholder="Enter Your Email"
                  keyboardType="email-address"
                  value={value} onChangeText={onChange}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              rules={{
                required: 'Password is required',
                minLength: { value: 6, message: 'At least 6 characters' },
              }}
              render={({ field: { onChange, value } }) => (
                <View>
                  <FormField
                    label="Password" icon="🔒"
                    placeholder="Enter Your Password"
                    secureText value={value}
                    onChangeText={(t) => { onChange(t); setPw(t); }}
                    error={errors.password?.message}
                  />
                  <StrengthBar password={value} />
                </View>
              )}
            />

            <View style={{ marginTop: 16 }}>
              <Controller
                control={control}
                name="confirmPassword"
                rules={{
                  required: 'Confirm your password',
                  validate: (v) => v === getValues('password') || 'Passwords do not match',
                }}
                render={({ field: { onChange, value } }) => (
                  <FormField
                    label="Confirm Password" icon="🔐"
                    placeholder="Confirm Your Password"
                    secureText value={value} onChangeText={onChange}
                    error={errors.confirmPassword?.message}
                  />
                )}
              />
            </View>

            <AppButton label={isRegistering ? "Checking..." : "Continue"} onPress={handleSubmit(onSubmit)} style={{ marginTop: 4 }} loading={isRegistering} />
            <Divider text="already have an account?" />
            <AppButton label="Sign In" variant="outline" onPress={() => router.back()} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1, backgroundColor: Colors.g1 },
  scroll: { paddingHorizontal: 24, flexGrow: 1 },
  steps: { flexDirection: 'row', gap: 6, marginBottom: 20 },
  dot: { width: 8, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)' },
  dotActive: { width: 24, backgroundColor: Colors.white },
  brand: { marginBottom: 28 },
  headline: { fontSize: 48, fontFamily: Fonts.bold, color: Colors.white, lineHeight: 50, marginBottom: 10 },
  italic: { color: Colors.g5 },
  sub: { fontSize: 15, color: 'rgba(255,255,255,0.55)', fontFamily: Fonts.regular, lineHeight: 22 },
  card: { backgroundColor: 'rgba(255,255,255,0.97)', borderRadius: 28, padding: 28 },
  cardTitle: { fontSize: 26, fontFamily: Fonts.bold, color: Colors.ink, marginBottom: 4 },
  cardSub: { fontSize: 13, color: Colors.muted, fontFamily: Fonts.regular, marginBottom: 22 },
});