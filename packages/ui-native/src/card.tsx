import { View, type ViewProps } from 'react-native';
import { cn } from './cn';

export function Card({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View
      className={cn('border-border bg-card gap-2 rounded-lg border p-4', className)}
      {...props}
    />
  );
}
