import { Colors, Fonts } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={s.root}>
      <Text style={s.icon}>🔖</Text>
      <Text style={s.title}>Saved Recipes</Text>
      <Text style={s.sub}>Coming soon</Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.soft, alignItems: 'center', justifyContent: 'center', gap: 8 },
  icon: { fontSize: 52 },
  title: { fontSize: 24, fontFamily: Fonts.bold, color: Colors.ink },
  sub: { fontSize: 14, color: Colors.muted, fontFamily: Fonts.regular },
});