import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Field } from '@/components/field';

type Errors = {
  email?: string;
  password?: string;
};

// Mesma checagem de formato usada no cadastro (v1 ainda não tem backend).
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Tela de login (Sign in) — tela 03.
 * Valida os campos localmente. NÃO envia pra backend:
 * em caso de sucesso só mostra um aviso na tela + console.log.
 */
export function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/welcome');
    }
  }

  function handleSignIn() {
    const nextErrors: Errors = {};

    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      // Sem backend ainda — só registramos localmente. Nunca logamos a senha.
      console.log('Sign in válido', { email: email.trim() });
    } else {
      setSuccess(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-10"
        keyboardShouldPersistTaps="handled">
        {/* Voltar */}
        <View className="mt-2 mb-4">
          <Pressable
            onPress={handleBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-slate-100">
            <Text className="text-2xl leading-none text-slate-700">←</Text>
          </Pressable>
        </View>

        {/* Título + subtítulo */}
        <Text className="text-3xl font-extrabold text-slate-900">Welcome back</Text>
        <Text className="mt-2 text-base leading-relaxed text-slate-500">
          Sign in to keep tracking your hydration.
        </Text>

        {/* Campos */}
        <View className="mt-8 gap-5">
          <Field
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            error={errors.email}
          />

          <Field
            label="Password"
            placeholder="Your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
            error={errors.password}
          />
        </View>

        {/* Botão principal */}
        <Pressable
          onPress={handleSignIn}
          className="mt-8 items-center justify-center rounded-2xl bg-blue-600 py-4 active:opacity-80">
          <Text className="text-base font-semibold text-white">Sign in</Text>
        </Pressable>

        {/* Aviso de sucesso (sem backend ainda) */}
        {success && (
          <View className="mt-4 rounded-2xl bg-green-50 px-4 py-3">
            <Text className="text-center text-sm font-medium text-green-700">
              Looks good! Sign in isn&apos;t wired up yet.
            </Text>
          </View>
        )}

        {/* Forgot password — apenas visual por ora */}
        <View className="mt-4 items-center">
          <Text className="text-sm font-semibold text-blue-600">Forgot password?</Text>
        </View>

        {/* Rodapé */}
        <View className="mt-8 flex-row justify-center">
          <Text className="text-sm text-slate-500">Don&apos;t have an account? </Text>
          <Link href="/sign-up" replace className="text-sm font-semibold text-blue-600">
            Sign up
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
