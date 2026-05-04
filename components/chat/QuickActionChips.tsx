import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { ThemedView } from '../themed-view';

export interface QuickAction {
  id: string;
  label: string;
}

interface QuickActionChipsProps {
  actions: QuickAction[];
  onPress?: (action: QuickAction) => void;
}

export const QuickActionChips: React.FC<QuickActionChipsProps> = ({ actions, onPress }) => {
  return (
    <ThemedView
      className="flex-shrink-0 flex-col gap-2 justify-start items-start"
    >
      {actions.map((action) => (
        <TouchableOpacity
          key={action.id}
          onPress={() => onPress?.(action)}
          activeOpacity={0.7}
          className="bg-white border border-[#e4e6eb] rounded-[10px] px-3 h-7 items-center justify-center w-fit"
        >
          <Text className="text-[#16181d] text-[12px] font-medium">{action.label}</Text>
        </TouchableOpacity>
      ))}
    </ThemedView>
  );
};
