import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type KnownTabName = 'chat' | 'agenda' | 'profile' | 'index' | 'explore';

const TAB_CONFIG: Record<
  KnownTabName,
  {
    label: string;
    icon: React.ComponentProps<typeof MaterialIcons>['name'];
    badge?: number;
  }
> = {
  chat: { label: 'Chat', icon: 'chat-bubble-outline', badge: 3 },
  agenda: { label: 'Agenda', icon: 'calendar-today' },
  profile: { label: 'Profil', icon: 'person-outline' },
  index: { label: 'Chat', icon: 'chat-bubble-outline', badge: 3 },
  explore: { label: 'Agenda', icon: 'calendar-today' },
};

export function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      <View style={[styles.tabBar, { backgroundColor: palette.surface, borderTopColor: palette.border }]}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const tab =
            TAB_CONFIG[route.name as KnownTabName] ?? {
              label: route.name,
              icon: 'radio-button-unchecked',
            };

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={descriptors[route.key]?.options.tabBarAccessibilityLabel}
              key={route.key}
              onLongPress={onLongPress}
              onPress={onPress}
              style={styles.tabButton}>
              <View style={styles.iconBlock}>
                <View
                  style={[
                    styles.iconContainer,
                    isFocused
                      ? [styles.iconContainerActive, Shadows.primary]
                      : null,
                  ]}>
                  {isFocused ? (
                    <LinearGradient
                      colors={['#0A0B0D', '#063A94', '#0066FF']}
                      end={{ x: 1, y: 0.8 }}
                      start={{ x: 0, y: 0 }}
                      style={StyleSheet.absoluteFillObject}
                    />
                  ) : null}
                  <MaterialIcons
                    color={isFocused ? Colors.light.surface : palette.tabIconDefault}
                    name={tab.icon}
                    size={20}
                  />
                </View>
                {tab.badge && route.name === 'chat' ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[styles.label, { color: isFocused ? palette.text : palette.tabIconDefault }]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  tabBar: {
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Spacing.md,
  },
  tabButton: {
    alignItems: 'center',
    flex: 1,
    gap: Spacing.sm,
  },
  iconBlock: {
    position: 'relative',
  },
  iconContainer: {
    alignItems: 'center',
    borderRadius: Radius.md,
    height: 40,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 40,
  },
  iconContainerActive: {
    ...Platform.select({
      web: { boxShadow: '0px 10px 15px rgba(0, 102, 255, 0.3)' },
      default: {},
    }),
  },
  label: {
    ...Typography.caption,
    marginBottom: 2,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.surface,
    borderRadius: Radius.pill,
    borderWidth: 2,
    justifyContent: 'center',
    minWidth: 20,
    paddingHorizontal: 4,
    position: 'absolute',
    right: -8,
    top: -6,
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.light.surface,
    fontSize: 10,
    lineHeight: 14,
  },
});
