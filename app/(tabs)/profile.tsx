import { AppButton } from '@/components/ui';
import { Colors, Fonts, Radius, Shadow } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ProfileForm = { email: string; firstName: string; lastName: string; bio: string };

function InfoRow({
  icon, iconBg, label, value, editable,
  onChangeText, error, keyboardType, placeholder,
}: {
  icon: string; iconBg: string; label: string;
  value: string; editable: boolean;
  onChangeText?: (t: string) => void;
  error?: string; keyboardType?: 'default' | 'email-address';
  placeholder?: string;
}) {
  return (
    <View>
      <View style={ir.row}>
        <View style={[ir.iconWrap, { backgroundColor: iconBg }]}>
          <Text style={{ fontSize: 15 }}>{icon}</Text>
        </View>
        <View style={ir.content}>
          <Text style={ir.label}>{label}</Text>
          <TextInput
            style={[ir.input, editable && ir.inputEditable]}
            value={value}
            onChangeText={onChangeText}
            editable={editable}
            keyboardType={keyboardType ?? 'default'}
            autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
            placeholder={placeholder}
            placeholderTextColor={Colors.muted}
          />
        </View>
        {!editable && <Text style={ir.arrow}>›</Text>}
      </View>
      {!!error && (
        <View style={ir.errWrap}>
          <Text style={ir.errText}>⚠ {error}</Text>
        </View>
      )}
    </View>
  );
}

const ir = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: 'rgba(212,232,218,0.5)',
  },
  iconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1 },
  label: {
    fontSize: 10, fontFamily: Fonts.bold,
    letterSpacing: 0.9, textTransform: 'uppercase', color: Colors.muted, marginBottom: 3,
  },
  input: {
    fontSize: 14, fontFamily: Fonts.medium, color: Colors.ink,
    padding: 0, margin: 0,
  },
  inputEditable: { color: Colors.g2 },
  arrow: { fontSize: 18, color: Colors.muted },
  errWrap: { paddingHorizontal: 62, marginTop: -4, marginBottom: 8 },
  errText: { fontSize: 11, color: Colors.red, fontFamily: Fonts.medium },
});

function SettingsRow({ icon, iconBg, label, value, onPress }: {
  icon: string; iconBg: string; label: string; value: string; onPress: () => void;
}) {
  return (
    <TouchableOpacity style={ir.row} onPress={onPress} activeOpacity={0.7}>
      <View style={[ir.iconWrap, { backgroundColor: iconBg }]}>
        <Text style={{ fontSize: 15 }}>{icon}</Text>
      </View>
      <View style={ir.content}>
        <Text style={ir.label}>{label}</Text>
        <Text style={[ir.input, { color: Colors.ink }]}>{value}</Text>
      </View>
      <Text style={ir.arrow}>›</Text>
    </TouchableOpacity>
  );
}

function Card({ title, iconLabel, children }: {
  title: string; iconLabel: string; children: React.ReactNode;
}) {
  return (
    <View style={[cd.card, Shadow.card]}>
      <View style={cd.head}>
        <Text style={cd.headTitle}>{title}</Text>
        <Text style={{ fontSize: 14 }}>{iconLabel}</Text>
      </View>
      <View>{children}</View>
    </View>
  );
}

const cd = StyleSheet.create({
  card: {
    marginHorizontal: 20, marginBottom: 14,
    borderRadius: 20, backgroundColor: Colors.white,
    borderWidth: 1.5, borderColor: Colors.border, overflow: 'hidden',
  },
  head: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  headTitle: {
    fontSize: 10.5, fontFamily: Fonts.bold,
    letterSpacing: 1.1, textTransform: 'uppercase', color: Colors.muted,
  },
});

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, setUser, logout } = useUser();
  const [isEditing, setIsEditing] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm<ProfileForm>({
    defaultValues: {
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      bio: user.bio,
    },
  });

  useEffect(() => {
    reset({
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      bio: user.bio,
    });
  }, [user]);

  const displayName = user.firstName
    ? user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName
    : 'User';

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission needed', 'Allow photo access to change your avatar.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, aspect: [1, 1], quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUser({ avatar: result.assets[0].uri });
    }
  };

  const pickCover = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, aspect: [16, 9], quality: 0.8,
    });
    if (!result.canceled && result.assets[0]) {
      setUser({ coverPhoto: result.assets[0].uri });
    }
  };

  const onSave = (data: ProfileForm) => {
    setUser({ email: data.email, firstName: data.firstName, lastName: data.lastName, bio: data.bio });
    setIsEditing(false);
    Alert.alert('✅ Saved', 'Your profile has been updated.');
  };

  const onCancel = () => {
    reset({ email: user.email, firstName: user.firstName, lastName: user.lastName, bio: user.bio });
    setIsEditing(false);
  };

  const confirmLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Sign Out', 
        style: 'destructive', 
        onPress: () => { 
          logout();
          router.dismissAll();
          router.replace('/');
        } 
      },
    ]);
  };

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>

        <View style={s.coverWrap}>
          {user.coverPhoto
            ? <Image source={{ uri: user.coverPhoto }} style={s.coverImg} resizeMode="cover" />
            : <LinearGradient colors={[Colors.g1, Colors.g2, Colors.g3]} style={s.coverImg} />
          }
          <LinearGradient
            colors={['rgba(13,27,18,0.25)', 'rgba(13,27,18,0.65)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={s.coverTopbar}>
            <View style={{ width: 36 }} />
            <Text style={s.coverTitle}>My Profile</Text>
            <TouchableOpacity
              style={[s.editPill, isEditing && s.editPillActive]}
              onPress={() => isEditing ? onCancel() : setIsEditing(true)}
              activeOpacity={0.85}
            >
              <Text style={[s.editPillText, isEditing && { color: Colors.g2 }]}>
                {isEditing ? 'Cancel' : 'Edit'}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={s.changeCover} onPress={pickCover} activeOpacity={0.8}>
            <Text style={s.changeCoverText}>📷  Change Cover</Text>
          </TouchableOpacity>
        </View>

        <View style={s.avStatsRow}>
          <View style={s.avWrap}>
            {user.avatar
              ? <Image source={{ uri: user.avatar }} style={s.avImg} />
              : (
                <LinearGradient colors={[Colors.g3, Colors.g4]} style={s.avImg}>
                  <Text style={s.avInitial}>{(user.firstName || 'U')[0].toUpperCase()}</Text>
                </LinearGradient>
              )
            }
            <TouchableOpacity style={s.avEditBtn} onPress={pickAvatar} activeOpacity={0.85}>
              <Text style={{ fontSize: 12 }}>✏️</Text>
            </TouchableOpacity>
          </View>
          <View style={s.statsRow}>
            {[['1','Recipes'], ['2','Friends'], ['3','Likes']].map(([num, lbl]) => (
              <View key={lbl} style={s.stat}>
                <Text style={s.statNum}>{num}</Text>
                <Text style={s.statLbl}>{lbl}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={s.nameArea}>
          <Text style={s.displayName}>{displayName}</Text>
          <Text style={s.displayEmail}>{user.email || 'Tap Edit to add email'}</Text>
          {user.bio ? <Text style={s.displayBio}>{user.bio}</Text> : null}
        </View>

        {isEditing && (
          <TouchableOpacity style={s.photoHint} onPress={pickAvatar} activeOpacity={0.8}>
            <View style={s.photoHintIcon}><Text style={{ fontSize: 20 }}>📸</Text></View>
            <View>
              <Text style={s.photoHintTitle}>Update Profile Photo</Text>
              <Text style={s.photoHintSub}>JPG, PNG · Max 5MB</Text>
            </View>
          </TouchableOpacity>
        )}

        <Card title="Account Information" iconLabel="👤">
          <Controller control={control} name="email"
            rules={{ required: 'Email required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="📧" iconBg="#dde8ff" label="Email"
                value={value} editable={isEditing} onChangeText={onChange}
                keyboardType="email-address" placeholder="your@email.com"
                error={errors.email?.message}
              />
            )}
          />
          <Controller control={control} name="firstName"
            rules={{ required: 'First name required', minLength: { value: 2, message: 'At least 2 chars' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="🪪" iconBg="#d8f3dc" label="First Name"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="First name" error={errors.firstName?.message}
              />
            )}
          />
          <Controller control={control} name="lastName"
            rules={{ required: 'Last name required', minLength: { value: 2, message: 'At least 2 chars' } }}
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="🪪" iconBg="#fff3e0" label="Last Name"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="Last name" error={errors.lastName?.message}
              />
            )}
          />
          <Controller control={control} name="bio"
            render={({ field: { onChange, value } }) => (
              <InfoRow icon="📝" iconBg="#fce4ec" label="Bio"
                value={value} editable={isEditing} onChangeText={onChange}
                placeholder="Tell the community about you"
              />
            )}
          />
        </Card>

        <Card title="Preferences" iconLabel="⚙️">
          <SettingsRow icon="🔔" iconBg="#d8f3dc" label="Notifications" value="Enabled"
            onPress={() => Alert.alert('Coming soon!', 'Notification settings')} />
          <SettingsRow icon="🔒" iconBg="#dde8ff" label="Privacy" value="Public profile"
            onPress={() => Alert.alert('Coming soon!', 'Privacy settings')} />
          <SettingsRow icon="🎨" iconBg="#fff3e0" label="Theme" value="Light"
            onPress={() => Alert.alert('Coming soon!', 'Theme settings')} />
        </Card>

        {isEditing && (
          <View style={s.actions}>
            <AppButton label="Save Changes" onPress={handleSubmit(onSave)} />
            <AppButton label="Cancel" variant="outline" onPress={onCancel} style={{ marginTop: 10 }} />
          </View>
        )}

        <TouchableOpacity style={s.logoutBtn} onPress={confirmLogout} activeOpacity={0.85}>
          <Text style={s.logoutBtnText}>Sign Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.soft },

  coverWrap: { height: 220, position: 'relative', overflow: 'hidden' },
  coverImg: { position: 'absolute', inset: 0, width: '100%', height: '100%' } as any,
  coverTopbar: {
    position: 'absolute', top: 12, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 18,
  },
  coverTitle: { fontSize: 16, fontFamily: Fonts.bold, color: Colors.white },
  editPill: {
    backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)', borderRadius: Radius.full,
    paddingVertical: 7, paddingHorizontal: 18,
  },
  editPillActive: { backgroundColor: 'rgba(255,255,255,0.95)' },
  editPillText: { fontSize: 13, fontFamily: Fonts.bold, color: Colors.white },
  changeCover: {
    position: 'absolute', bottom: 12, right: 14,
    backgroundColor: 'rgba(0,0,0,0.45)', borderRadius: 12,
    paddingVertical: 5, paddingHorizontal: 11,
  },
  changeCoverText: { fontSize: 11, fontFamily: Fonts.semiBold, color: 'rgba(255,255,255,0.85)' },

  avStatsRow: {
    flexDirection: 'row', alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 22, marginTop: -50, marginBottom: 6,
    backgroundColor: Colors.white, paddingBottom: 0,
  },
  avWrap: { width: 96, height: 96, position: 'relative' },
  avImg: {
    width: 96, height: 96, borderRadius: 48,
    borderWidth: 4, borderColor: Colors.white,
    overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
  },
  avInitial: { fontSize: 38, fontFamily: Fonts.bold, color: Colors.white },
  avEditBtn: {
    position: 'absolute', bottom: 2, right: 2,
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: Colors.g2, borderWidth: 2.5, borderColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
    ...Shadow.card,
  },
  statsRow: { flexDirection: 'row', gap: 18, paddingBottom: 8 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.ink, lineHeight: 24 },
  statLbl: { fontSize: 10, fontFamily: Fonts.bold, letterSpacing: 0.5, textTransform: 'uppercase', color: Colors.muted, marginTop: 2 },

  nameArea: { paddingHorizontal: 22, paddingVertical: 6, backgroundColor: Colors.white, marginBottom: 14 },
  displayName: { fontSize: 24, fontFamily: Fonts.bold, color: Colors.ink, lineHeight: 26, marginBottom: 3 },
  displayEmail: { fontSize: 13, color: Colors.muted, fontFamily: Fonts.regular },
  displayBio: { fontSize: 12.5, color: Colors.muted, fontFamily: Fonts.regular, marginTop: 4 },

  photoHint: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    marginHorizontal: 20, marginBottom: 14,
    backgroundColor: Colors.g6,
    borderWidth: 1.5, borderColor: Colors.g4, borderStyle: 'dashed',
    borderRadius: 16, padding: 14,
  },
  photoHintIcon: {
    width: 42, height: 42, backgroundColor: Colors.g3,
    borderRadius: 12, alignItems: 'center', justifyContent: 'center',
  },
  photoHintTitle: { fontSize: 13, fontFamily: Fonts.bold, color: Colors.g1, marginBottom: 2 },
  photoHintSub: { fontSize: 11.5, color: Colors.muted, fontFamily: Fonts.regular },

  actions: { paddingHorizontal: 20, marginBottom: 14 },

  logoutBtn: {
    height: 50, borderRadius: 16,
    marginHorizontal: 20, marginBottom: 14,
    backgroundColor: 'rgba(230,57,70,0.12)',
    alignItems: 'center', justifyContent: 'center',
    flexDirection: 'row', gap: 6,
    borderWidth: 1, borderColor: 'rgba(230,57,70,0.2)',
  },
  logoutBtnText: { fontSize: 15, fontFamily: Fonts.semiBold, color: Colors.red },
});