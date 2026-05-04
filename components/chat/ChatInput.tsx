import React, { useState } from 'react';
import { Image, TextInput, TouchableOpacity, View } from 'react-native';

const ICON_ATTACHMENT = require('@/assets/icons/attachement-icon.png');
const ICON_MIC        = require('@/assets/icons/mic-icon.png');
const ICON_SEND       = require('@/assets/icons/send-icon.png');

interface ChatInputProps {
  onSend?: (text: string) => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend?.(text.trim());
    setText('');
  };

  return (
    <View className="bg-white border-t border-[#e4e6eb] px-4 pt-4 pb-4">
      <View className="flex-row items-end gap-2">
        {/* Text area container */}
        <View
          className="flex-1 bg-[#f4f6f9] rounded-2xl overflow-hidden"
          style={{ borderWidth: 1.5, borderColor: 'transparent' }}
        >
          {/* Text input */}
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Posez votre question..."
            placeholderTextColor="#99a1af"
            multiline
            className="text-[#0a0b0d] text-sm px-4 pt-3 pb-2 leading-5 tracking-tight"
            style={{ maxHeight: 120, minHeight: 44 }}
          />

          {/* Toolbar row */}
          <View className="flex-row items-center gap-2 px-3 pb-2">
            <TouchableOpacity
              activeOpacity={0.7}
              className="w-8 h-8 rounded-[10px] items-center justify-center"
            >
              <Image
                source={ICON_ATTACHMENT }
                className="w-5 h-5"
                resizeMode="contain"
              />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              className="w-8 h-8 rounded-[10px] items-center justify-center"
            >
              <Image
                source={ICON_MIC}
                className="w-5 h-5"
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Send Button */}
        <TouchableOpacity
          onPress={handleSend}
          activeOpacity={0.8}
          className="w-11 h-11 bg-[#0066ff] rounded-[14px] items-center justify-center"
          style={{
            shadowColor: '#0066ff',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
        >
          <Image source={ICON_SEND} className="w-5 h-5" resizeMode="contain" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
