import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing, Typography } from '@/constants/theme';

export default function ChatScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>AI Chat</ThemedText>
      <ThemedText>Todo 4 will implement the full conversation UI from Figma.</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: Spacing.sm,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  title: {
    ...Typography.subtitle,
  },
});
