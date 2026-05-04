import React, { useRef, useState } from 'react';
import {
    Platform,
    ScrollView,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';


import { ChatBubble, ChatMessage } from '@/components/chat/ChatBubble';
import { ChatHeader } from '@/components/chat/ChatHeader';
import { ChatInput } from '@/components/chat/ChatInput';
import { PerformanceSummaryMessage } from '@/components/chat/PerformanceSummaryMessage';
import { QuickAction } from '@/components/chat/QuickActionChips';
import { TypingIndicator } from '@/components/chat/TypingIndicator';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

// ─── Initial conversation ────────────────────────────────────────────────────

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    sender: 'ai',
    text: "👋 Bonjour Jean !\n\nJe suis votre assistant intelligent. Comment puis-je vous aider aujourd'hui ?",
    timestamp: 'Il y a quelques instants',
  },
  {
    id: '2',
    sender: 'user',
    text: 'Peux-tu me donner un résumé des performances de cette semaine ?',
    timestamp: "À l'instant",
    userInitials: 'JK',
  },
];

// ─── Screen ──────────────────────────────────────────────────────────────────

export default function ChatScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(true); // show typing after user's message
  const [activeTab, setActiveTab] = useState('chat');

  const handleSend = (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: "À l'instant",
      userInitials: 'JK',
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "Je traite votre demande. Voici ce que j'ai trouvé pour vous.",
          timestamp: "À l'instant",
        },
      ]);
    }, 2000);

    // Scroll to bottom
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleNewConversation = () => {
    setMessages(INITIAL_MESSAGES);
    setIsTyping(false);
  };

  const handleQuickAction = (action: QuickAction) => {
    handleSend(action.label);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} className="flex-1 bg-[#fafafb]">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        {/* ── Header ── */}
        <ChatHeader onNewConversation={handleNewConversation} />

        {/* ── Messages ── */}
        <ScrollView
          ref={scrollRef}
          className="flex-1 px-4 pt-4"
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          keyboardDismissMode="interactive"
        >
          {/* First AI welcome bubble */}
          <ChatBubble message={messages[0]} />

          {/* User question bubble */}
          {messages[1] && <ChatBubble message={messages[1]} />}

          {/* Performance summary — shown as AI response to perf question */}
          <PerformanceSummaryMessage
            timestamp="À l'instant"
            onActionPress={handleQuickAction}
          />

          {/* Any additional messages */}
          {messages.slice(2).map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}

          {/* Typing indicator */}
          {isTyping && <TypingIndicator />}

          {/* Bottom spacer */}
          <View className="h-4" />
        </ScrollView>

        {/* ── Input ── */}
        <ChatInput onSend={handleSend} />

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}