import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';

// AI icon from Figma
const AI_ICON = require('@/assets/icons/AI-icon.png');

interface ChatHeaderProps {
  onNewConversation?: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onNewConversation }) => {
  return (
    <View className="bg-white border-b border-[#e4e6eb] px-4 pt-4 pb-[1px] h-[72px]">
      <View className="flex-row items-center justify-between h-10">
        {/* AI Assistant Info */}
        <View className="flex-row items-center gap-3">
          {/* Avatar with gradient — using inline style for gradient */}
          <View
            className="w-10 h-10 rounded-[14px] items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 4,
              backgroundColor: undefined,
            }}
          >
            <LinearGradient
              colors={['#0066ff', '#00e0ff']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-10 h-10 rounded-[14px] items-center justify-center overflow-hidden"
              style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden' }}
            >
              <Image source={AI_ICON} className="w-5 h-5" contentFit="cover" style={{ width: 20, height: 20 }} />
            </LinearGradient>
            {/* Online dot */}
            <View className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#00c950] border-2 border-white" />
          </View>

          {/* Name & Status */}
          <View className="gap-0.5">
            <ThemedText className="text-[#0a0b0d] text-sm font-bold tracking-tight leading-5">
              Assistant IA
            </ThemedText>
            <View className="flex-row items-center gap-1.5">
              <View className="w-1.5 h-1.5 rounded-full bg-[#00c950]" />
              <Text className="text-[#00a63e] text-[12px] font-normal leading-4">En ligne</Text>
            </View>
          </View>
        </View>

        {/* New Conversation Button */}
        <TouchableOpacity onPress={onNewConversation} activeOpacity={0.7}>
          <Text className="text-[#0066ff] text-[12px] font-medium">Nouvelle conversation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
