import { Avatar, SectionHeader } from '@/components/ui';
import { Colors, Fonts, Radius, Shadow } from '@/constants/theme';
import { useUser } from '@/context/UserContext';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MENU_ITEMS = [
  { id: '1', icon: '📖', label: 'Recipes',    bg: ['#d8f3dc','#b7e4c7'], color: Colors.g1 },
  { id: '2', icon: '💬', label: 'Chats',      bg: ['#dde8ff','#c4d4ff'], color: '#2d4db3' },
  { id: '3', icon: '🌐', label: 'Networks',   bg: ['#e8f5ff','#cce4ff'], color: '#1565c0' },
  { id: '4', icon: '👥', label: 'Friends',    bg: ['#fff3e0','#ffe0b2'], color: '#bf6c00' },
  { id: '5', icon: '❤️',  label: 'Favourites', bg: ['#fce4ec','#f8bbd9'], color: '#ad1457' },
  { id: '6', icon: '☁️', label: 'Uploads',   bg: ['#fff8e1','#ffecb3'], color: '#e65100' },
];

const RECIPES = [
  { id: '1', icon: '🍜', name: 'Spicy Ramen Bowl',     rating: '4.9', time: '15m', bg: [Colors.g5, Colors.g6] },
  { id: '2', icon: '🥗', name: 'Avocado Salad',        rating: '4.7', time: '10m', bg: ['#d8f3dc','#b7e4c7'] },
  { id: '3', icon: '🍕', name: 'Sourdough Pizza',      rating: '5.0', time: '40m', bg: ['#fff3e0','#ffe0b2'] },
  { id: '4', icon: '🍰', name: 'Mango Cheesecake',     rating: '4.8', time: '60m', bg: ['#fce4ec','#f8bbd9'] },
];

interface Notification { id: string; icon: string; bg: string; title: string; sub: string; time: string }
const INITIAL_NOTIFS: Notification[] = [
  { id: '1', icon: '👍', bg: '#dde8ff', title: 'Maria liked your recipe', sub: 'Garlic Butter Shrimp got 24 new likes!', time: '2m ago' },
  { id: '2', icon: '👨‍🍳', bg: '#d8f3dc', title: 'New follower', sub: 'Chef Marco is now following you', time: '1h ago' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning ☀️';
  if (h < 17) return 'Good afternoon 🌤';
  return 'Good evening 🌙';
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useUser();
  const [notifs, setNotifs] = useState<Notification[]>(INITIAL_NOTIFS);

  const displayName = user.firstName
    ? user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName
    : 'User';

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <View style={s.topbar}>
        <View>
          <Text style={s.greeting}>{getGreeting()}</Text>
          <Text style={s.name}>{displayName}</Text>
        </View>
        <View style={s.topRight}>
          <TouchableOpacity
            style={s.notifBtn}
            onPress={() => Alert.alert('Notifications', `You have ${notifs.length} notification(s)`)}
          >
            <Text style={{ fontSize: 17 }}>🔔</Text>
            {notifs.length > 0 && <View style={s.notifDot} />}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/(tabs)/profile')} activeOpacity={0.85}>
            <Avatar uri={user.avatar} name={user.firstName} size={42} radius={13} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}>

        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=70' }}
          style={s.hero}
          imageStyle={{ borderRadius: 20, opacity: 0.45 }}
        >
          <LinearGradient
            colors={['rgba(13,27,18,0.75)', 'rgba(13,27,18,0.3)']}
            style={[StyleSheet.absoluteFill, { borderRadius: 20 }]}
          />
          <View style={s.heroContent}>
            <View style={s.heroTag}><Text style={s.heroTagText}>✨  FEATURED TODAY</Text></View>
            <Text style={s.heroTitle}>Creamy Garlic{'\n'}Butter Pasta</Text>
            <Text style={s.heroSub}>Ready in 20 min · Easy · Italian</Text>
          </View>
        </ImageBackground>

        <SectionHeader title="Quick Access" action="See All" onAction={() => Alert.alert('Coming soon!')} />
        <View style={s.grid}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity key={item.id} style={s.menuCard} activeOpacity={0.8}
              onPress={() => Alert.alert(item.label, `${item.label} coming soon!`)}>
              <LinearGradient colors={item.bg as [string, string]} style={s.menuIcon}>
                <Text style={{ fontSize: 24 }}>{item.icon}</Text>
              </LinearGradient>
              <Text style={[s.menuLabel, { color: item.color }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <SectionHeader title="Trending Now" action="See All" onAction={() => Alert.alert('Coming soon!')} />
        <FlatList
          data={RECIPES}
          keyExtractor={(i) => i.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={[s.recipeCard, Shadow.card]} activeOpacity={0.85}
              onPress={() => Alert.alert(item.name, 'Recipe detail coming soon!')}>
              <LinearGradient colors={item.bg as [string, string]} style={s.rcImg}>
                <Text style={{ fontSize: 36 }}>{item.icon}</Text>
                <View style={s.rcTime}><Text style={s.rcTimeText}>⏱ {item.time}</Text></View>
              </LinearGradient>
              <View style={s.rcBody}>
                <Text style={s.rcName}>{item.name}</Text>
                <Text style={s.rcRating}>⭐ {item.rating}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        <SectionHeader
          title="Notifications"
          action="Clear all"
          onAction={() => setNotifs([])}
        />
        <View style={[s.notifPanel, Shadow.card]}>
          <View style={s.notifPanelHead}>
            <Text style={s.notifPanelTitle}>
              🔔 Activity{' '}
              {notifs.length > 0 && (
                <View style={s.notifBadge}>
                  <Text style={s.notifBadgeText}>{notifs.length}</Text>
                </View>
              )}
            </Text>
          </View>
          {notifs.length === 0
            ? (
              <View style={s.notifEmpty}>
                <Text style={{ fontSize: 36, marginBottom: 8 }}>🔕</Text>
                <Text style={s.notifEmptyText}>No new notifications</Text>
              </View>
            )
            : notifs.map((n) => (
              <View key={n.id} style={s.notifItem}>
                <View style={[s.niIcon, { backgroundColor: n.bg }]}>
                  <Text style={{ fontSize: 17 }}>{n.icon}</Text>
                </View>
                <View style={s.niBody}>
                  <Text style={s.niTitle}>{n.title}</Text>
                  <Text style={s.niSub}>{n.sub}</Text>
                </View>
                <Text style={s.niTime}>{n.time}</Text>
              </View>
            ))
          }
        </View>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.soft },

  topbar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 12,
    backgroundColor: 'rgba(240,247,242,0.95)',
    borderBottomWidth: 1, borderBottomColor: 'rgba(212,232,218,0.6)',
  },
  greeting: { fontSize: 12, color: Colors.muted, fontFamily: Fonts.medium, marginBottom: 1 },
  name: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.ink },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  notifBtn: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: Colors.white, borderWidth: 1.5, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  notifDot: {
    position: 'absolute', top: 6, right: 6,
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: Colors.red, borderWidth: 1.5, borderColor: Colors.soft,
  },

  hero: {
    marginHorizontal: 20, marginTop: 16,
    height: 168, borderRadius: 20,
    overflow: 'hidden', backgroundColor: Colors.g2,
    ...Shadow.card,
  },
  heroContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20 },
  heroTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(82,183,136,0.25)',
    borderWidth: 1, borderColor: 'rgba(82,183,136,0.4)',
    borderRadius: Radius.full, paddingVertical: 3, paddingHorizontal: 10, marginBottom: 8,
  },
  heroTagText: { fontSize: 9.5, fontFamily: Fonts.bold, letterSpacing: 1.2, color: Colors.g5 },
  heroTitle: { fontSize: 22, fontFamily: Fonts.bold, color: Colors.white, lineHeight: 26, marginBottom: 4 },
  heroSub: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontFamily: Fonts.regular },

  grid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 10,
    paddingHorizontal: 20,
  },
  menuCard: {
    width: '30.5%', backgroundColor: Colors.white,
    borderRadius: 18, paddingVertical: 18, paddingHorizontal: 8,
    alignItems: 'center', gap: 8,
    ...Shadow.card,
  },
  menuIcon: { width: 52, height: 52, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontSize: 12, fontFamily: Fonts.bold, letterSpacing: 0.3 },

  recipeCard: {
    width: 145, borderRadius: 18,
    backgroundColor: Colors.white, overflow: 'hidden',
  },
  rcImg: {
    height: 95, alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  rcTime: {
    position: 'absolute', bottom: 6, right: 6,
    backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 8, paddingHorizontal: 7, paddingVertical: 2,
  },
  rcTimeText: { fontSize: 10, color: Colors.white, fontFamily: Fonts.semiBold },
  rcBody: { padding: 10 },
  rcName: { fontSize: 12.5, fontFamily: Fonts.bold, color: Colors.ink, marginBottom: 3, lineHeight: 17 },
  rcRating: { fontSize: 11, color: Colors.muted, fontFamily: Fonts.medium },

  notifPanel: {
    marginHorizontal: 20, borderRadius: 18,
    backgroundColor: Colors.white, overflow: 'hidden',
    borderWidth: 1.5, borderColor: Colors.border,
  },
  notifPanelHead: {
    padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  notifPanelTitle: { fontSize: 16, fontFamily: Fonts.bold, color: Colors.g1 },
  notifBadge: {
    backgroundColor: Colors.red, borderRadius: 10,
    paddingHorizontal: 6, paddingVertical: 1, marginLeft: 6,
    display: 'flex',
  },
  notifBadgeText: { fontSize: 9, color: Colors.white, fontFamily: Fonts.bold },
  notifEmpty: { alignItems: 'center', padding: 28 },
  notifEmptyText: { fontSize: 13, color: Colors.muted, fontFamily: Fonts.regular },
  notifItem: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    padding: 13, borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  niIcon: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  niBody: { flex: 1 },
  niTitle: { fontSize: 13, fontFamily: Fonts.semiBold, color: Colors.ink, marginBottom: 2 },
  niSub: { fontSize: 11.5, color: Colors.muted, fontFamily: Fonts.regular },
  niTime: { fontSize: 10.5, color: Colors.muted, fontFamily: Fonts.regular, marginTop: 2 },
});