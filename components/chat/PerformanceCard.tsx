import React from 'react';
import { Image, ImageSourcePropType, Text, View } from 'react-native';

export interface PerformanceCardProps {
  icon: ImageSourcePropType | undefined;
  iconBgColor: string;
  title: string;
  badge: string;
  badgeColor: string;
  value: string;
  subtitle: string;
  gradientColors: [string, string]; // [from, to] — used as backgroundColor fallback
  borderColor: string;
}

export const PerformanceCard: React.FC<PerformanceCardProps> = ({
  icon,
  iconBgColor,
  title,
  badge,
  badgeColor,
  value,
  subtitle,
  gradientColors,
  borderColor,
}) => {
  return (
    <View
      className="w-full rounded-[14px] p-3 mb-2 overflow-hidden"
      style={{
        // NativeWind v4 supports LinearGradient via 'bg-gradient' but requires
        // expo-linear-gradient for true gradients. Using the "from" color as solid fallback.
        backgroundColor: gradientColors[0],
        borderWidth: 0.5,
        borderColor,
      }}
    >
      {/* Header Row */}
      <View className="flex-row items-center justify-between mb-3">
        {/* Icon + Title */}
        <View className="flex-row items-center gap-2">
          <View
            className="w-8 h-8 rounded-[10px] items-center justify-center"
            style={{ backgroundColor: iconBgColor }}
          >
            <Image source={icon} className="w-4 h-4" resizeMode="contain" />
          </View>
          <Text className="text-[#0a0b0d] text-[12px] font-semibold">{title}</Text>
        </View>

        {/* Badge */}
        <Text className="text-[12px] font-semibold" style={{ color: badgeColor }}>
          {badge}
        </Text>
      </View>

      {/* Value */}
      <Text className="text-[#0a0b0d] text-xl font-bold tracking-tight mb-1">{value}</Text>

      {/* Subtitle */}
      <Text className="text-[#6a7282] text-[11px] tracking-[0.06px]">{subtitle}</Text>
    </View>
  );
};
