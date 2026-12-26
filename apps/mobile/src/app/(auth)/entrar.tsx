import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/mobile';
import { SignInInput } from '@repo/contracts';
import { Alert, Button, Card, Input, Title } from '@repo/ui-native';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { authClient } from '@/lib/auth-client';

export default function SignInScreen() {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const form = useForm<SignInInput>({
    resolver: zodResolver(SignInInput),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setError(undefined);
    const result = await authClient.signIn.email(values);
    if (result.error) return setError(authErrorMessage(result.error));
    router.replace('/notas');
  });

  return (
    <SafeAreaView className="flex-1 justify-center p-6">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Card className="gap-4">
          <Title>Entrar</Title>
          {error ? <Alert variant="destructive" message={error} /> : null}
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Input
                label="E-mail"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <Input
                label="Senha"
                secureTextEntry
                autoComplete="current-password"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
              />
            )}
          />
          <Button
            title="Entrar"
            loading={form.formState.isSubmitting}
            onPress={() => void onSubmit()}
          />
          <View className="flex-row justify-between">
            <Link href="/cadastro" className="text-primary">
              Criar conta
            </Link>
          </View>
        </Card>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
