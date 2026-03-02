import { AppButton, Divider, FormField } from '@/components/ui';
import { Colors, Fonts, Radius, Shadow } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import { authService } from '@/services/authService';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    ImageBackground, Keyboard, KeyboardAvoidingView, Platform,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type LoginForm = { email: string; password: string };

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setUser } = useUser();
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    defaultValues: { email: '', password: '' },
  });

  useFocusEffect(
    useCallback(() => {
      return () => {
        Keyboard.dismiss();
      };
    }, [])
  );

  const onSubmit = async (data: LoginForm) => {
    Keyboard.dismiss();
    setLoginError('');
    setIsLoading(true);
    
    try {
      const isValidCredentials = await authService.verifyCredentials(data.email, data.password);
      
      if (!isValidCredentials) {
        setLoginError('Invalid email or password. Please try again.');
        setIsLoading(false);
        return;
      }
      
      setUser({ email: data.email, firstName: 'User' });
      setIsLoading(false);
      router.replace('/(tabs)');
    } catch (error) {
      setLoginError('Invalid email or password. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../images/recipe-bg.png')}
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
          onScrollBeginDrag={() => Keyboard.dismiss()}
        >
          <View style={s.brand}>
            <View style={s.tag}>
              <Text style={s.tagText}>🌿  CULINARY COMMUNITY</Text>
            </View>
            <Text style={s.headline}>Recipe{'\n'}<Text style={s.headlineItalic}>Book</Text></Text>
            <Text style={s.tagline}>Discover, share & cook{'\n'}extraordinary meals together.</Text>
          </View>

          <View style={[s.card, Shadow.strong]}>
            <Text style={s.cardTitle}>Welcome</Text>
            <Text style={s.cardSub}>Sign in to your account</Text>

            <Controller
              control={control}
              name="email"
              rules={{
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
              }}
              render={({ field: { onChange, value } }) => (
                <FormField
                  label="Email Address" icon="📧"
                  placeholder="Email"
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
                <FormField
                  label="Password" icon="🔒"
                  placeholder="Password"
                  secureText value={value} onChangeText={onChange}
                  error={errors.password?.message}
                />
              )}
            />

            {loginError && (
              <View style={s.errorBox}>
                <Text style={s.errorText}>{loginError}</Text>
              </View>
            )}

            <AppButton label={isLoading ? "Signing In..." : "Sign In"} onPress={handleSubmit(onSubmit)} loading={isLoading} />
            <Divider text="new to Recipe Book?" />
            <AppButton
              label="Create an Account"
              variant="outline"
              onPress={() => router.push('/register')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1 },
  scroll: { paddingHorizontal: 24, flexGrow: 1 },
  brand: { marginBottom: 28 },
  tag: {
    alignSelf: 'flex-start',
    borderWidth: 1, borderColor: 'rgba(149,213,178,0.4)',
    borderRadius: Radius.full, paddingVertical: 5, paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 18,
  },
  tagText: { fontSize: 10, fontFamily: Fonts.bold, letterSpacing: 1.5, color: Colors.g5 },
  headline: { fontSize: 52, fontFamily: Fonts.bold, color: Colors.white, lineHeight: 54, marginBottom: 10 },
  headlineItalic: { color: Colors.g5 },
  tagline: { fontSize: 15, color: 'rgba(255,255,255,0.55)', fontFamily: Fonts.regular, lineHeight: 22 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: 28, padding: 28,
  },
  cardTitle: { fontSize: 26, fontFamily: Fonts.bold, color: Colors.ink, marginBottom: 4 },
  cardSub: { fontSize: 13, color: Colors.muted, fontFamily: Fonts.regular, marginBottom: 22 },
  errorBox: {
    backgroundColor: 'rgba(230, 57, 70, 0.1)',
    borderWidth: 1.5,
    borderColor: Colors.red,
    borderRadius: Radius.full,
    padding: 14,
    marginBottom: 16,
  },
  errorText: { fontSize: 13, fontFamily: Fonts.semiBold, color: Colors.red, textAlign: 'center' },
});