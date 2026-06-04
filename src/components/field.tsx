import { Text, TextInput, View } from 'react-native';

type FieldProps = {
  label: string;
  error?: string;
} & React.ComponentProps<typeof TextInput>;

/**
 * Campo de formulário reutilizável: label + input + mensagem de erro.
 * A borda fica vermelha quando há erro.
 */
export function Field({ label, error, ...inputProps }: FieldProps) {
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
