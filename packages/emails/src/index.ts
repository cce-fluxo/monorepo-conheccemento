import { render, toPlainText } from '@react-email/render';
import { createElement } from 'react';
import { ResetPassword, type ResetPasswordProps } from './templates/reset-password.js';
import { VerifyEmail, type VerifyEmailProps } from './templates/verify-email.js';

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

async function build(
  subject: string,
  element: Parameters<typeof render>[0],
): Promise<RenderedEmail> {
  const html = await render(element);
  return { subject, html, text: toPlainText(html) };
}

export function renderVerifyEmail(props: VerifyEmailProps) {
  return build(`Confirme seu e-mail no ${props.appName}`, createElement(VerifyEmail, props));
}

export function renderResetPassword(props: ResetPasswordProps) {
  return build(`Redefina sua senha no ${props.appName}`, createElement(ResetPassword, props));
}

export type { ResetPasswordProps, VerifyEmailProps };
