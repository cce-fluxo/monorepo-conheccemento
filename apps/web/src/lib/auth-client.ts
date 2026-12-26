'use client';

import { createWebAuthClient } from '@repo/auth/web';

/** Cliente do Better Auth no navegador (mesma origem; o Next repassa /api/auth). */
export const authClient = createWebAuthClient();
