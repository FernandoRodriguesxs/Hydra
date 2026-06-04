import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Errors = {
  name?: string;
  email?: string;
  password?: string;
};

// Checagem simples de formato de email. A validação "de verdade"
// acontece no servidor mais pra frente (v1 não tem backend ainda).
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Tela de criar conta (Sign up) — tela 02.
 * Captura e valida os campos localmente. NÃO envia pra backend:
 * em caso de sucesso só mostra um aviso na tela + console.log.
 */
export function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  function handleContinue() {
    const nextErrors: Errors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSuccess(true);
      // Sem backend ainda — só registramos localmente. Nunca logamos a senha.
      console.log('Sign up válido', { name: name.trim(), email: email.trim() });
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
        {/* Voltar — apenas visual por ora */}
        <View className="mt-2 mb-4">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-slate-100">
            <Text className="text-2xl leading-none text-slate-700">←</Text>
          </View>
        </View>

        {/* Título + subtítulo */}
        <Text className="text-3xl font-extrabold text-slate-900">Create your account</Text>
        <Text className="mt-2 text-base leading-relaxed text-slate-500">
          Start tracking your daily water intake in seconds.
        </Text>

        {/* Campos */}
        <View className="mt-8 gap-5">
          <Field
            label="Full name"
            placeholder="Jane Doe"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoComplete="name"
            error={errors.name}
          />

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
            placeholder="At least 6 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password-new"
            error={errors.password}
          />
        </View>

        {/* Botão principal */}
        <Pressable
          onPress={handleContinue}
          className="mt-8 items-center justify-center rounded-2xl bg-blue-600 py-4 active:opacity-80">
          <Text className="text-base font-semibold text-white">Continue</Text>
        </Pressable>

        {/* Aviso de sucesso (sem backend ainda) */}
        {success && (
          <View className="mt-4 rounded-2xl bg-green-50 px-4 py-3">
            <Text className="text-center text-sm font-medium text-green-700">
              Looks good! Account creation isn&apos;t wired up yet.
            </Text>
          </View>
        )}

        {/* Divisória "ou" */}
        <View className="my-7 flex-row items-center gap-4">
          <View className="h-px flex-1 bg-slate-200" />
          <Text className="text-sm font-medium uppercase text-slate-400">ou</Text>
          <View className="h-px flex-1 bg-slate-200" />
        </View>

        {/* Botões sociais — apenas visuais por ora */}
        <View className="gap-3">
          <View className="items-center justify-center rounded-2xl border border-slate-200 py-4">
            <Text className="text-base font-semibold text-slate-700">Google</Text>
          </View>
          <View className="items-center justify-center rounded-2xl border border-slate-200 py-4">
            <Text className="text-base font-semibold text-slate-700">Apple</Text>
          </View>
        </View>

        {/* Rodapé — apenas visual por ora */}
        <View className="mt-8 flex-row justify-center">
          <Text className="text-sm text-slate-500">Already have an account? </Text>
          <Text className="text-sm font-semibold text-blue-600">Sign in</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type FieldProps = {
  label: string;
  error?: string;
} & React.ComponentProps<typeof TextInput>;

/**
 * Campo de formulário local desta tela (label + input + erro).
 * Mantido aqui de propósito: quando tivermos mais telas de formulário,
 * combinamos extrair um componente reutilizável pra src/components.
 */
function Field({ label, error, ...inputProps }: FieldProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-slate-700">{label}</Text>
      <TextInput
        className={`rounded-2xl border bg-white px-4 py-3.5 text-base text-slate-900 ${
          error ? 'border-red-400' : 'border-slate-200'
        }`}
        placeholderTextColor="#94a3b8"
        {...inputProps}
      />
      {error && <Text className="text-sm text-red-500">{error}</Text>}
    </View>
  );
}
