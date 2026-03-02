import { AppButton, FormField } from '@/components/ui';
import { Colors, Fonts, Shadow } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import { useFocusEffect } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SetupForm = { firstName: string; lastName: string; bio: string };

export default function SetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, setUser } = useUser();

  const { control, handleSubmit, formState: { errors } } = useForm<SetupForm>({
    defaultValues: { firstName: '', lastName: '', bio: '' },
  });

  useFocusEffect(
    useCallback(() => {
      return () => {
        Keyboard.dismiss();
      };
    }, [])
  );

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, aspect: [1, 1], quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUser({ avatar: result.assets[0].uri });
    }
  };

  const onSubmit = (data: SetupForm) => {
    Keyboard.dismiss();
    setUser({ firstName: data.firstName, lastName: data.lastName, bio: data.bio });
    router.replace('/(tabs)');
  };

  const skip = () => {
    Keyboard.dismiss();
    setUser({ firstName: 'User' });
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
      <LinearGradient colors={[Colors.g1, Colors.g2]} style={[s.header, { paddingTop: insets.top + 24 }]}>
        <View style={s.steps}>
          <View style={[s.dot, s.dotDone]} />
          <View style={[s.dot, s.dotActive]} />
        </View>
        <Text style={s.headerTitle}>Set Up Your{'\n'}Profile</Text>
        <Text style={s.headerSub}>Tell the community a bit about you</Text>
      </LinearGradient>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={[s.scrollContent, { paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={() => Keyboard.dismiss()}
      >
        <View style={[s.card, Shadow.strong]}>
          <View style={s.avSection}>
            <TouchableOpacity style={s.avRing} onPress={pickAvatar} activeOpacity={0.8}>
              {user.avatar
                ? <Image source={{ uri: user.avatar }} style={s.avImg} />
                : (
                  <View style={s.avPlaceholder}>
                    <Text style={{ fontSize: 32 }}>🧑‍🍳</Text>
                    <Text style={s.avPlaceholderText}>ADD PHOTO</Text>
                  </View>
                )
              }
            </TouchableOpacity>
            <Text style={s.avHint}>📷  Tap to upload profile photo</Text>
          </View>

          <View style={s.form}>
          <Controller
            control={control}
            name="firstName"
            rules={{
              required: 'First name is required',
              minLength: { value: 2, message: 'At least 2 characters' },
            }}
            render={({ field: { onChange, value } }) => (
              <FormField
                label="First Name"
                placeholder="Enter Your First Name"
                autoCapitalize="words"
                value={value} onChangeText={onChange}
                error={errors.firstName?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="lastName"
            rules={{
              required: 'Last name is required',
              minLength: { value: 2, message: 'At least 2 characters' },
            }}
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Last Name"
                placeholder="Enter Your Last Name"
                autoCapitalize="words"
                value={value} onChangeText={onChange}
                error={errors.lastName?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="bio"
            render={({ field: { onChange, value } }) => (
              <FormField
                label="Bio (optional)"
                placeholder="Introduce Yourself"
                autoCapitalize="sentences"
                value={value} onChangeText={onChange}
              />
            )}
          />

          <AppButton label="Complete Setup" onPress={handleSubmit(onSubmit)} style={{ marginTop: 8 }} />
          <AppButton label="Skip for now" variant="outline" onPress={skip} style={{ marginTop: 10 }} />
        </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  header: {
    paddingHorizontal: 28, paddingBottom: 20,
    position: 'relative',
  },
  steps: { flexDirection: 'row', gap: 6, marginBottom: 20 },
  dot: { width: 8, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)' },
  dotActive: { width: 24, backgroundColor: Colors.white },
  dotDone: { width: 8, backgroundColor: 'rgba(255,255,255,0.6)' },
  headerTitle: { fontSize: 34, fontFamily: Fonts.bold, color: Colors.white, lineHeight: 38, marginBottom: 6 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', fontFamily: Fonts.regular },
  scroll: { flex: 1},
  scrollContent: { paddingHorizontal: 0, flexGrow: 1 },
  card: { backgroundColor: 'rgba(255,255,255,0.97)', borderRadius: 28, padding: 28, marginHorizontal: 0, marginTop: 20, marginBottom: 20 },
  avSection: { alignItems: 'center', marginVertical: 24 },
  avRing: {
    width: 100, height: 100, borderRadius: 50,
    borderWidth: 2.5, borderColor: Colors.g4, borderStyle: 'dashed',
    backgroundColor: Colors.g6, overflow: 'hidden',
    alignItems: 'center', justifyContent: 'center',
  },
  avImg: { width: 100, height: 100, borderRadius: 50 },
  avPlaceholder: { alignItems: 'center', gap: 4 },
  avPlaceholderText: { fontSize: 9, fontFamily: Fonts.bold, letterSpacing: 1, color: Colors.g3 },
  avHint: { marginTop: 10, fontSize: 12, color: Colors.muted, fontFamily: Fonts.medium },
  form: {},
});