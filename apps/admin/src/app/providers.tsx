'use client';

import { configureApiClient } from '@repo/api-client';
import { Toaster } from '@repo/ui/toaster';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, useState } from 'react';

// Mesma origem: o Next repassa /v1 para a API e o cookie vai junto.
configureApiClient({ baseUrl: '', credentials: 'include' });

export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } }),
  );
  return (
    <QueryClientProvider client={client}>
      {children}
      <Toaster />
    </QueryClientProvider>
  );
}
