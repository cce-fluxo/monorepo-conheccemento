import { z } from 'zod';

// Formulários de conta. As regras batem com o servidor (apps/api/src/auth/auth.factory.ts).
const password = z.string().min(10, 'Use pelo menos 10 caracteres').max(128);

export const SignInInput = z.object({
  email: z.email('E-mail inválido'),
  password: z.string().min(1, 'Informe a senha'),
});
export type SignInInput = z.infer<typeof SignInInput>;

export const SignUpInput = z
  .object({
    name: z.string().trim().min(2, 'Informe seu nome').max(120),
    email: z.email('E-mail inválido'),
    password,
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, 'É preciso aceitar os termos e o aviso de privacidade'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'As senhas não conferem',
  });
export type SignUpInput = z.infer<typeof SignUpInput>;

export const ForgotPasswordInput = z.object({ email: z.email('E-mail inválido') });
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordInput>;

export const ResetPasswordInput = z
  .object({ password, confirmPassword: z.string() })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'As senhas não conferem',
  });
export type ResetPasswordInput = z.infer<typeof ResetPasswordInput>;

export const TotpCodeInput = z.object({ code: z.string().regex(/^\d{6}$/, 'Código de 6 dígitos') });
export type TotpCodeInput = z.infer<typeof TotpCodeInput>;
