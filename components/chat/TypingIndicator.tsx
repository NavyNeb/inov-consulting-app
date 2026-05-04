import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, View } from 'react-native';

const AI_ICON = require('@/assets/icons/AI-icon.png');

export const TypingIndicator: React.FC = () => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: -4, duration: 300, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.delay(600 - delay),
        ])
      );

    const a1 = animateDot(dot1, 0);
    const a2 = animateDot(dot2, 150);
    const a3 = animateDot(dot3, 300);

    a1.start();
    a2.start();
    a3.start();

    return () => {
      a1.stop();
      a2.stop();
      a3.stop();
    };
  }, [dot1, dot2, dot3]);

  return (
    <View className="flex-row items-start gap-3 mb-4">
      {/* AI Avatar */}
      <LinearGradient
        colors={['#0066ff', '#00e0ff']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="w-8 h-8 rounded-[10px] items-center justify-center flex-shrink-0"
        style={{ width: 32, height: 32, borderRadius: 10, overflow: 'hidden' }}
      >
        <Image source={ AI_ICON } className="w-4 h-4" resizeMode="contain" />
      </LinearGradient>

      {/* Typing bubble */}
      <View
        className="bg-white border border-[#e4e6eb] px-5 py-3 rounded-tl-[6px] rounded-tr-4xl rounded-bl-4xl rounded-br-4xl"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.08,
          shadowRadius: 2,
          elevation: 1,
        }}
      >
        <View className="flex-row items-center gap-3.5 h-3">
          {[dot1, dot2, dot3].map((dot, i) => (
            <Animated.View
              key={i}
              className="w-2 h-2 rounded-full bg-[#99a1af]"
              style={{ transform: [{ translateY: dot }] }}
            />
          ))}
        </View>
      </View>
    </View>
  );
};
