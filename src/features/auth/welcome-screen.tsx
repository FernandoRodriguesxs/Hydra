import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Tela de boas-vindas (v1) — 100% estática por enquanto.
 * Sem navegação e sem ações nos botões: é só o visual.
 */
export function WelcomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 pb-8">
        {/* Nome do app no topo */}
        <Text className="mt-2 text-center text-base font-semibold tracking-[4px] text-blue-600">
          HYDRA
        </Text>

        {/* Ilustração central — placeholder (gota d'água) */}
        <View className="flex-1 items-center justify-center">
          <View className="h-44 w-44 items-center justify-center rounded-full bg-blue-100">
            <View className="h-28 w-28 items-center justify-center rounded-full bg-blue-500">
              <Text className="text-6xl">💧</Text>
            </View>
          </View>
        </View>

        {/* Título + subtítulo */}
        <View className="mb-10 items-center gap-3">
          <Text className="text-center text-4xl font-extrabold text-slate-900">
            Every sip, counted.
          </Text>
          <Text className="max-w-xs text-center text-base leading-relaxed text-slate-500">
            Set your daily water goal and track every glass. Hydra keeps you on pace with gentle
            reminders.
          </Text>
        </View>

        {/* Botões */}
        <View className="gap-3">
          <Link href="/sign-up" asChild>
            <Pressable className="items-center justify-center rounded-2xl bg-blue-600 py-4">
              <Text className="text-base font-semibold text-white">Create account</Text>
            </Pressable>
          </Link>
          <Link href="/sign-in" asChild>
            <Pressable className="items-center justify-center rounded-2xl py-4">
              <Text className="text-base font-semibold text-blue-600">
                I already have an account
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}
