import { defineConfig } from 'orval';

// Lê o OpenAPI exportado pela API e gera funções e hooks TanStack Query.
// Rode pela raiz: pnpm gen:client
export default defineConfig({
  api: {
    input: { target: '../../apps/api/openapi.json' },
    output: {
      mode: 'tags-split',
      target: 'src/generated/endpoints',
      schemas: 'src/generated/model',
      client: 'react-query',
      httpClient: 'fetch',
      clean: true,
      override: {
        mutator: { path: 'src/fetcher.ts', name: 'apiFetch' },
        fetch: { includeHttpResponseReturnType: false },
      },
    },
  },
});
