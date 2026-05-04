import { Colors, Palette, Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import {
    Animated,
    Easing,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [email, setEmail] = useState('jean.kamga@inov-consulting.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [translateAnim] = useState(() => new Animated.Value(12));
  const router = useRouter();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);

  const hasError = Boolean(errorMessage);
  const passwordDisplay = useMemo(() => (showPassword ? password : '•'.repeat(password.length)), [password, showPassword]);

  const onSubmit = async () => {
    setIsSubmitting(true);
    const emailIsValid = /\S+@\S+\.\S+/.test(email.trim());
    const passwordIsValid = password.trim().length >= 6;

    if (!emailIsValid || !passwordIsValid) {
      setErrorMessage('Veuillez vérifier vos identifiants et réessayer.');
      setIsSubmitting(false);
      return;
    }

    router.push('/(tabs)/chat');

    setErrorMessage(null);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 120 : 0}
        style={styles.flex}>
        <ScrollView bounces={false} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <LinearGradient colors={['#0A0B0D', '#0C1A3B', '#041740']} style={styles.hero}>
            <View style={styles.brandRow}>
              <LinearGradient colors={['#0066FF', '#00E0FF']} style={styles.brandIcon}>
                <View style={styles.brandIconInner} />
              </LinearGradient>
              <View>
                <Text style={styles.brandTitle}>Inov Consulting</Text>
                <Text style={styles.brandSubtitle}>AI ASSISTANT PLATFORM</Text>
              </View>
            </View>

            <View style={styles.poweredBy}>
              <View style={styles.poweredDot} />
              <Text style={styles.poweredText}>POWERED BY AI · V2.4</Text>
            </View>

            <Text style={styles.heroTitle}>{`Votre assistant \nintelligent pour \ndiriger sans friction`}</Text>
            <Text style={styles.heroParagraph}>
              Gestion d&apos;agenda, echanges conversationnels et intelligence metier - reunis dans une seule interface concue pour les decideurs.
            </Text>
          </LinearGradient>
          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [{ translateY: translateAnim }],
              },
            ]}>
            <Text style={styles.cardTitle}>Connexion</Text>
            <Text style={styles.cardSubtitle}>Entrez vos identifiants pour acceder a votre espace.</Text>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Adresse e-mail</Text>
              <View style={styles.inputShell}>
                <MaterialIcons color={Palette.neutral400} name="mail-outline" size={16} />
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  onChangeText={setEmail}
                  placeholder="jean.kamga@inov-consulting.com"
                  placeholderTextColor={Palette.neutral400}
                  style={styles.input}
                  value={email}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <View style={styles.passwordHeader}>
                <Text style={styles.fieldLabel}>Mot de passe</Text>
                <Pressable>
                  <Text style={styles.linkText}>Mot de passe oublie ?</Text>
                </Pressable>
              </View>
              <View style={[styles.inputShell, hasError ? styles.inputShellError : styles.inputShellFocused]}>
                <MaterialIcons color={Palette.brandBlue} name="lock-outline" size={16} />
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  style={styles.input}
                  value={showPassword ? password : passwordDisplay}
                />
                <Pressable hitSlop={8} onPress={() => setShowPassword((value) => !value)}>
                  <MaterialIcons color={Palette.neutral400} name={showPassword ? 'visibility-off' : 'visibility'} size={16} />
                </Pressable>
              </View>
              {hasError ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
            </View>

            <Pressable onPress={() => setRememberMe((value) => !value)} style={styles.rememberRow}>
              <View style={[styles.checkbox, rememberMe ? styles.checkboxActive : null]}>
                {rememberMe ? <MaterialIcons color={Palette.neutral0} name="check" size={12} /> : null}
              </View>
              <Text style={styles.rememberText}>Se souvenir de moi pendant 30 jours</Text>
            </Pressable>

            <Pressable disabled={isSubmitting} onPress={onSubmit} style={styles.submitButton}>
              <Text style={styles.submitText}>{isSubmitting ? 'Connexion...' : 'Se connecter'}</Text>
              <MaterialIcons color={Palette.neutral0} name="arrow-forward" size={16} />
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerLabel}>OU CONTINUEZ AVEC</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <Pressable style={styles.socialButton}>
                <MaterialIcons color="#EA4335" name="public" size={16} />
                <Text style={styles.socialText}>Google</Text>
              </Pressable>
              <Pressable style={styles.socialButton}>
                <MaterialIcons color={Palette.black} name="business" size={16} />
                <Text style={styles.socialText}>Microsoft</Text>
              </Pressable>
            </View>

            <Text style={styles.footerText}>
              Pas encore de compte ? <Text style={styles.footerStrong}>Demander un acces</Text>
            </Text>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Palette.black,
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    backgroundColor: Palette.black,
    flexGrow: 1,
  },
  hero: {
    minHeight: 420,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: 20,
  },
  brandIcon: {
    alignItems: 'center',
    borderRadius: Radius.md,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  brandIconInner: {
    borderColor: Palette.neutral0,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    height: 20,
    width: 20,
  },
  brandTitle: {
    ...Typography.bodyStrong,
    color: Palette.neutral0,
    fontSize: 16,
    lineHeight: 24,
  },
  brandSubtitle: {
    ...Typography.overline,
    color: Palette.neutral400,
    letterSpacing: 0.7,
  },
  poweredBy: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: 20,
  },
  poweredDot: {
    backgroundColor: Palette.brandCyan,
    borderRadius: Radius.pill,
    height: 8,
    width: 8,
  },
  poweredText: {
    ...Typography.overline,
    color: Palette.brandCyan,
  },
  heroTitle: {
    ...Typography.display,
    color: Palette.neutral0,
    marginBottom: 12,
    maxWidth: 330,
  },
  heroParagraph: {
    ...Typography.bodyLarge,
    color: 'rgba(255,255,255,0.65)',
  },
  card: {
    backgroundColor: Palette.neutral0,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    marginTop: -16,
    minHeight: 540,
    paddingHorizontal: Spacing.xl,
    paddingTop: 32,
  },
  cardTitle: {
    ...Typography.display,
    color: Palette.black,
    fontSize: 36,
    lineHeight: 40,
  },
  cardSubtitle: {
    ...Typography.bodyLarge,
    color: Palette.neutral500,
    marginTop: 8,
  },
  fieldGroup: {
    gap: Spacing.sm,
    marginTop: 22,
  },
  fieldLabel: {
    ...Typography.caption,
    color: Palette.neutral900,
    fontWeight: '600',
  },
  inputShell: {
    alignItems: 'center',
    backgroundColor: Palette.neutral100,
    borderColor: 'transparent',
    borderRadius: Radius.md,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: Spacing.sm,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  inputShellFocused: {
    backgroundColor: Palette.neutral0,
    borderColor: Palette.brandBlue,
    shadowColor: Palette.brandBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  inputShellError: {
    borderColor: '#E11D48',
  },
  input: {
    ...Typography.body,
    color: Palette.black,
    flex: 1,
  },
  passwordHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  linkText: {
    ...Typography.caption,
    color: Palette.brandBlue,
  },
  rememberRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: 20,
  },
  checkbox: {
    alignItems: 'center',
    borderColor: Palette.neutral200,
    borderRadius: 4,
    borderWidth: 1,
    height: 18,
    justifyContent: 'center',
    width: 18,
  },
  checkboxActive: {
    backgroundColor: Palette.brandBlue,
    borderColor: Palette.brandBlue,
  },
  rememberText: {
    ...Typography.body,
    color: Palette.neutral900,
  },
  submitButton: {
    ...Shadows.primary,
    alignItems: 'center',
    backgroundColor: Palette.black,
    borderRadius: Radius.md,
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
    marginTop: 22,
    minHeight: 52,
  },
  submitText: {
    ...Typography.bodyStrong,
    color: Palette.neutral0,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: 28,
  },
  dividerLine: {
    backgroundColor: Palette.neutral200,
    flex: 1,
    height: 1,
  },
  dividerLabel: {
    ...Typography.overline,
    color: Palette.neutral500,
  },
  socialRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: 18,
  },
  socialButton: {
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderColor: Palette.neutral200,
    borderRadius: Radius.md,
    borderWidth: 0.5,
    flex: 1,
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
    minHeight: 44,
  },
  socialText: {
    ...Typography.body,
    color: Palette.neutral900,
    fontWeight: '500',
  },
  footerText: {
    ...Typography.bodyLarge,
    color: Palette.neutral500,
    marginBottom: 30,
    marginTop: 28,
    textAlign: 'center',
  },
  footerStrong: {
    color: Palette.black,
    fontWeight: '600',
  },
  errorText: {
    ...Typography.caption,
    color: '#E11D48',
  },
});
