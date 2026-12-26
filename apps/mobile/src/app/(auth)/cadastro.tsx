import { zodResolver } from '@hookform/resolvers/zod';
import { authErrorMessage } from '@repo/auth/mobile';
import { SignUpInput } from '@repo/contracts';
import { Alert, Button, Card, Input, Text, Title } from '@repo/ui-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { authClient } from '@/lib/auth-client';

type Field = 'name' | 'email' | 'password' | 'confirmPassword';
const FIELDS: { name: Field; label: string; secure?: boolean }[] = [
  { name: 'name', label: 'Nome' },
  { name: 'email', label: 'E-mail' },
  { name: 'password', label: 'Senha (mín. 10 caracteres)', secure: true },
  { name: 'confirmPassword', label: 'Confirme a senha', secure: true },
];

export default function SignUpScreen() {
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);
  const form = useForm<SignUpInput>({
    resolver: zodResolver(SignUpInput),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = form.handleSubmit(async ({ name, email, password }) => {
    setError(undefined);
    const result = await authClient.signUp.email({ name, email, password });
    if (result.error) return setError(authErrorMessage(result.error));
    setDone(true);
  });

  return (
    <SafeAreaView className="flex-1">
      <ScrollView contentContainerClassName="p-6 gap-4">
        <Title>Criar conta</Title>
        {done ? (
          <Alert
            variant="success"
            message="Conta criada. Abra o link que enviamos para o seu e-mail e depois entre."
          />
        ) : (
          <Card className="gap-4">
            {error ? <Alert variant="destructive" message={error} /> : null}
            {FIELDS.map((item) => (
              <Controller
                key={item.name}
                control={form.control}
                name={item.name}
                render={({ field, fieldState }) => (
                  <Input
                    label={item.label}
                    secureTextEntry={item.secure}
                    autoCapitalize={item.name === 'name' ? 'words' : 'none'}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                  />
                )}
              />
            ))}
            <Controller
              control={form.control}
              name="acceptTerms"
              render={({ field, fieldState }) => (
                <View className="gap-1">
                  <View className="flex-row items-center gap-3">
                    <Switch
                      value={field.value === true}
                      onValueChange={(value) => field.onChange(value || undefined)}
                    />
                    <Text className="flex-1 text-sm">
                      Li e aceito os termos de uso e o aviso de privacidade.
                    </Text>
                  </View>
                  {fieldState.error ? (
                    <Text className="text-sm text-destructive">{fieldState.error.message}</Text>
                  ) : null}
                </View>
              )}
            />
            <Button
              title="Criar conta"
              loading={form.formState.isSubmitting}
              onPress={() => void onSubmit()}
            />
          </Card>
        )}
        <Link href="/entrar" className="text-primary">
          Já tenho conta
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}
