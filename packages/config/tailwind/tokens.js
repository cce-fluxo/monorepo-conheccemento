// Fonte única dos tokens de design. Vale no web (Tailwind 4, via theme.css)
// e no mobile (NativeWind, via tailwind.config.js).
// Depois de mudar algo aqui, rode: pnpm --filter @repo/config gen:theme

/** Cores semânticas no padrão do shadcn/ui. Troque pela identidade do cliente. */
export const colors = {
  background: '#ffffff',
  foreground: '#0f172a',
  card: '#ffffff',
  'card-foreground': '#0f172a',
  popover: '#ffffff',
  'popover-foreground': '#0f172a',
  primary: '#1d4ed8',
  'primary-foreground': '#ffffff',
  secondary: '#f1f5f9',
  'secondary-foreground': '#0f172a',
  muted: '#f1f5f9',
  'muted-foreground': '#64748b',
  accent: '#f1f5f9',
  'accent-foreground': '#0f172a',
  destructive: '#dc2626',
  'destructive-foreground': '#ffffff',
  success: '#16a34a',
  'success-foreground': '#ffffff',
  border: '#e2e8f0',
  input: '#e2e8f0',
  ring: '#1d4ed8',
};

export const radius = {
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
};

export const fontFamily = {
  sans: ['Inter', 'system-ui', 'sans-serif'],
};

/** Gera o CSS de tema para o Tailwind 4. */
export function toThemeCss() {
  const lines = [
    '/* Gerado por packages/config/tailwind/build-theme.js a partir de tokens.js. Não edite à mão. */',
    '@theme {',
    ...Object.entries(colors).map(([name, value]) => `  --color-${name}: ${value};`),
    ...Object.entries(radius).map(([name, value]) => `  --radius-${name}: ${value};`),
    `  --font-sans: ${fontFamily.sans.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ')};`,
    '}',
    '',
  ];
  return lines.join('\n');
}
