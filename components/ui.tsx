import { Colors, Fonts, Radius } from '@/constants/theme';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle
} from 'react-native';

interface FormFieldProps {
  label: string;
  icon?: string;
  error?: string;
  secureText?: boolean;
  placeholder?: string;
  value: string;
  onChangeText: (t: string) => void;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words';
}

export function FormField({
  label, icon, error, secureText = false,
  placeholder, value, onChangeText,
  keyboardType = 'default', autoCapitalize = 'none',
}: FormFieldProps) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View style={ff.wrap}>
      <Text style={ff.label}>{label}</Text>
      <View style={[
        ff.inputRow,
        focused ? ff.focusedState : ff.unfocusedState,
        !!error && ff.errBorder,
      ]}>
        {icon ? <Text style={ff.icon}>{icon}</Text> : null}
        <TextInput
          style={[ff.input, !icon && { paddingLeft: 16 }]}
          placeholder={placeholder}
          placeholderTextColor={Colors.muted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureText && !visible}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {secureText && (
          <TouchableOpacity onPress={() => setVisible(!visible)} style={ff.eye}>
            <Image
              source={visible ? require('../images/eye-open.png') : require('../images/eye-closed.png')}
              style={{ width: 20, height: 20 }}
            />
          </TouchableOpacity>
        )}
      </View>
      {!!error && (
        <View style={ff.errRow}>
          <Text style={ff.errText}>⚠ {error}</Text>
        </View>
      )}
    </View>
  );
}

const ff = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: {
    fontSize: 11, fontFamily: Fonts.bold,
    letterSpacing: 1, textTransform: 'uppercase',
    color: Colors.ink2, marginBottom: 7,
  },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    height: 50, borderRadius: Radius.md,
    borderWidth: 1.5,
    backgroundColor: '#fafcfa',
  },
  unfocusedState: { borderColor: Colors.border },
  focusedState: { borderColor: Colors.g3 },
  errBorder: { borderColor: Colors.red, backgroundColor: '#fff8f8' },
  icon: { fontSize: 16, paddingLeft: 14, opacity: 0.5 },
  input: {
    flex: 1, height: '100%',
    paddingHorizontal: 12,
    fontFamily: Fonts.regular,
    fontSize: 14.5, color: Colors.ink,
  },
  eye: { paddingRight: 14 },
  errRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  errText: { fontSize: 11.5, color: Colors.red, fontFamily: Fonts.medium },
});

interface BtnProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  style?: ViewStyle;
  variant?: 'primary' | 'outline' | 'danger';
  disabled?: boolean;
}

export function AppButton({ label, onPress, loading, style, variant = 'primary', disabled }: BtnProps) {
  const isOutline = variant === 'outline';
  const isDanger = variant === 'danger';
  const isDisabled = loading || disabled;

  return (
    <TouchableOpacity
      style={[
        btn.base,
        isOutline ? btn.outline : isDanger ? btn.danger : btn.primary,
        isDisabled && btn.disabled,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.82}
      disabled={isDisabled}
    >
      {loading
        ? <ActivityIndicator color={isOutline ? Colors.g3 : Colors.white} />
        : <Text style={[btn.label, isOutline && { color: Colors.g3 }]}>{label}</Text>
      }
    </TouchableOpacity>
  );
}

const btn = StyleSheet.create({
  base: {
    height: 52, borderRadius: Radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  primary: { backgroundColor: Colors.g2 },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5, borderColor: Colors.g3,
  },
  danger: { backgroundColor: Colors.red },
  disabled: { opacity: 0.5 },
  label: {
    fontFamily: Fonts.bold, fontSize: 15,
    color: Colors.white, letterSpacing: 0.3,
  },
});

export function Divider({ text }: { text: string }) {
  return (
    <View style={dv.row}>
      <View style={dv.line} />
      <Text style={dv.text}>{text}</Text>
      <View style={dv.line} />
    </View>
  );
}

const dv = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 14 },
  line: { flex: 1, height: 1, backgroundColor: Colors.border },
  text: {
    marginHorizontal: 10, fontSize: 11.5,
    fontFamily: Fonts.medium, color: Colors.muted,
  },
});

export function SectionHeader({ title, action, onAction }: {
  title: string; action?: string; onAction?: () => void;
}) {
  return (
    <View style={sh.row}>
      <Text style={sh.title}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={sh.action}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const sh = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 12, marginTop: 20,
  },
  title: {
    fontSize: 20, fontFamily: Fonts.bold, color: Colors.ink,
  },
  action: { fontSize: 12.5, fontFamily: Fonts.semiBold, color: Colors.g3 },
});

export function Avatar({
  uri, name, size = 44, radius,
  style,
}: {
  uri?: string | null; name?: string; size?: number;
  radius?: number; style?: ViewStyle;
}) {
  const r = radius ?? size / 2;
  const initial = name ? name[0].toUpperCase() : '?';
  return (
    <View style={[
      av.wrap,
      { width: size, height: size, borderRadius: r },
      style,
    ]}>
      {uri
        ? <View style={[av.imgWrap, { borderRadius: r }]}>
            <View style={{ width: size, height: size, borderRadius: r, overflow: 'hidden' }}>
              {React.createElement(require('react-native').Image, {
                source: { uri },
                style: { width: size, height: size },
                resizeMode: 'cover',
              })}
            </View>
          </View>
        : <Text style={[av.initial, { fontSize: size * 0.38 }]}>{initial}</Text>
      }
    </View>
  );
}

const av = StyleSheet.create({
  wrap: {
    backgroundColor: Colors.g3,
    alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  },
  imgWrap: { overflow: 'hidden' },
  initial: { color: Colors.white, fontFamily: Fonts.bold },
});