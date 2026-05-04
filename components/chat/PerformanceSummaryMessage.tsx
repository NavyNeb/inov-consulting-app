import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, Text, View } from 'react-native';
import { PerformanceCard, PerformanceCardProps } from './PerformanceCard';
import { QuickAction, QuickActionChips } from './QuickActionChips';

const AI_ICON = require('@/assets/icons/AI-icon.png');

// Icons for each stat card
const ICON_PRODUCTIVITY = require('@/assets/icons/growth.png');
const ICON_MEETINGS     = require('@/assets/icons/calendar.png');
const ICON_DOCUMENTS    = require('@/assets/icons/notes.png');

const PERFORMANCE_CARDS: PerformanceCardProps[] = [
  {
    icon: ICON_PRODUCTIVITY,
    iconBgColor: '#0066ff',
    title: 'Productivité',
    badge: '+12%',
    badgeColor: '#00a63e',
    value: '94%',
    subtitle: '18 tâches complétées sur 19',
    gradientColors: ['#e8f0ff', '#f0f9ff'],
    borderColor: 'rgba(0,102,255,0.2)',
  },
  {
    icon: ICON_MEETINGS,
    iconBgColor: '#9810fa',
    title: 'Réunions',
    badge: '8 total',
    badgeColor: '#9810fa',
    value: '6.5h',
    subtitle: 'Temps moyen : 48 min',
    gradientColors: ['#faf5ff', '#fdf2f8'],
    borderColor: 'rgba(233,212,255,0.5)',
  },
  {
    icon: ICON_DOCUMENTS,
    iconBgColor: '#ff6900',
    title: 'Documents',
    badge: '+5 nouveaux',
    badgeColor: '#f54900',
    value: '23',
    subtitle: 'Créés cette semaine',
    gradientColors: ['#fff7ed', '#fefce8'],
    borderColor: 'rgba(255,214,168,0.5)',
  },
];

const QUICK_ACTIONS: QuickAction[] = [
  { id: '1', label: '📊 Rapport détaillé' },
  { id: '2', label: '📅 Planning semaine prochaine' },
  { id: '3', label: '💡 Suggestions' },
];

interface PerformanceSummaryMessageProps {
  timestamp?: string;
  onActionPress?: (action: QuickAction) => void;
}

export const PerformanceSummaryMessage: React.FC<PerformanceSummaryMessageProps> = ({
  timestamp = "À l'instant",
  onActionPress,
}) => {
  return (
    <View className="flex-row items-start gap-3 mb-4">
      {/* AI Avatar */}
      <LinearGradient
          colors={['#0066ff', '#00e0ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ width: 32, height: 32, borderRadius: 10, overflow: 'hidden' }}
        className="w-8 h-8 rounded-[10px] items-center justify-center flex-shrink-0"
      >
        <Image source={AI_ICON} className="w-4 h-4" resizeMode="contain" />
      </LinearGradient>

      {/* Content */}
      <View className="flex-1">
        {/* Main bubble */}
        <View
          className="bg-white border border-[#e4e6eb] px-4 pt-4 pb-4 rounded-tl-[6px] rounded-tr-4xl rounded-bl-4xl rounded-br-4xl"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 1,
            borderTopLeftRadius: 6,
                  borderTopRightRadius: 16,
                  borderBottomLeftRadius: 16,
                  borderBottomRightRadius: 16,
          }}
        >
          <Text className="text-[#364153] text-sm leading-[22px] tracking-tight mb-4">
            Voici un aperçu de vos performances cette semaine :
          </Text>

          {/* Stat Cards */}
          {PERFORMANCE_CARDS.map((card) => (
            <PerformanceCard key={card.title} {...card} />
          ))}
        </View>

        {/* Quick Action Chips */}
        <View className="mt-3">
          <QuickActionChips actions={QUICK_ACTIONS} onPress={onActionPress} />
        </View>

        {/* Timestamp */}
        <Text className="text-[#99a1af] text-[11px] mt-2 ml-1 tracking-[0.06px]">
          {timestamp}
        </Text>
      </View>
    </View>
  );
};
