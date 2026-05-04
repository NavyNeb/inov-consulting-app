import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, Text, View } from 'react-native';

// Icons
const AI_ICON = require('@/assets/icons/AI-icon.png');

export type MessageSender = 'ai' | 'user';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  text: string;
  timestamp: string;
  userInitials?: string; // for user messages
}

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isAI = message.sender === 'ai';

  return (
    <View className={`flex-row gap-3 mb-1 ${isAI ? 'items-start' : 'items-start justify-end'}`}>
      {/* AI Avatar */}
      {isAI && (
        <LinearGradient
          colors={['#0066ff', '#00e0ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ width: 32, height: 32, borderRadius: 10, overflow: 'hidden' }}
          className="w-8 h-8 rounded-[10px] items-center justify-center flex-shrink-0"
        >
          <Image source={ AI_ICON } className="w-4 h-4" resizeMode="contain" />
        </LinearGradient>
      )}

      {/* Bubble + Timestamp */}
      <View className={`flex-1 ${isAI ? '' : 'items-end'}`}>
        <View
          className={`
            px-4 py-4 max-w-[85%]
            ${isAI
              ? 'bg-white border border-[#e4e6eb] '
              : ''
            }
          `}
          style={
            isAI
              ? {
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 2,
                  elevation: 1,
                  borderTopLeftRadius: 6,
                  borderTopRightRadius: 16,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                }
              : {
                  backgroundColor: '#0066ff',
                  shadowColor: '#0066ff',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 2,
                  elevation: 10,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 6,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
                }
          }
        >
          <Text
            className={`text-sm leading-[22px] tracking-tight ${
              isAI ? 'text-[#364153]' : 'text-white'
            }`}
          >
            {message.text}
          </Text>
        </View>

        {/* Timestamp */}
        <Text className="text-[#99a1af] text-[11px] mt-1 mx-1 tracking-[0.06px]">
          {message.timestamp}
        </Text>
      </View>

      {/* User Avatar */}
      {!isAI && (
        <View
          className="w-8 h-8 rounded-[10px] items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#1a6fff' }}
        >
          <Text className="text-white text-[12px] font-bold">
            {message.userInitials ?? 'JK'}
          </Text>
        </View>
      )}
    </View>
  );
};
