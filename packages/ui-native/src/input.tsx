import { TextInput, type TextInputProps, View } from 'react-native';
import { cn } from './cn';
import { Text } from './text';

/** Campo com rótulo e mensagem de erro. Use com o Controller do React Hook Form. */
export function Input({
  label,
  error,
  className,
  ...props
}: TextInputProps & { label: string; error?: string; className?: string }) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        placeholderTextColor="#64748b"
        className={cn(
          'border-input bg-background text-foreground h-12 rounded-md border px-3 text-base',
          error && 'border-destructive',
          className,
        )}
        {...props}
      />
      {error ? <Text className="text-destructive text-sm">{error}</Text> : null}
    </View>
  );
}
