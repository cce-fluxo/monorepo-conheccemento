import { View } from 'react-native';
import { cn } from './cn';
import { Text } from './text';

export function Alert({
  message,
  variant = 'default',
}: {
  message: string;
  variant?: 'default' | 'destructive' | 'success';
}) {
  const color = {
    default: 'border-border',
    destructive: 'border-destructive',
    success: 'border-success',
  }[variant];
  const text = {
    default: 'text-foreground',
    destructive: 'text-destructive',
    success: 'text-success',
  }[variant];
  return (
    <View accessibilityRole="alert" className={cn('rounded-lg border p-3', color)}>
      <Text className={cn('text-sm', text)}>{message}</Text>
    </View>
  );
}
