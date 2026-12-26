import { ActivityIndicator, Pressable, type PressableProps, Text } from 'react-native';
import { cn } from './cn';

const VARIANTS = {
  default: { box: 'bg-primary', text: 'text-primary-foreground' },
  outline: { box: 'border border-input bg-background', text: 'text-foreground' },
  destructive: { box: 'bg-destructive', text: 'text-destructive-foreground' },
  ghost: { box: 'bg-transparent', text: 'text-primary' },
} as const;

export function Button({
  title,
  variant = 'default',
  loading = false,
  disabled,
  className,
  ...props
}: PressableProps & {
  title: string;
  variant?: keyof typeof VARIANTS;
  loading?: boolean;
  className?: string;
}) {
  const style = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled || loading), busy: loading }}
      disabled={disabled || loading}
      className={cn(
        'h-12 flex-row items-center justify-center rounded-md px-4 active:opacity-80',
        style.box,
        (disabled || loading) && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text className={cn('text-base font-medium', style.text)}>{title}</Text>
      )}
    </Pressable>
  );
}
