import { Text as RNText, type TextProps } from 'react-native';
import { cn } from './cn';

export function Text({ className, ...props }: TextProps & { className?: string }) {
  return <RNText className={cn('text-foreground text-base', className)} {...props} />;
}

export function Title({ className, ...props }: TextProps & { className?: string }) {
  return (
    <RNText
      accessibilityRole="header"
      className={cn('text-foreground text-2xl font-semibold', className)}
      {...props}
    />
  );
}
