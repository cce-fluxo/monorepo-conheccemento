import { Card, CardContent } from '@repo/ui/card';
import { Suspense } from 'react';
import { Verify } from './verify';

export default function VerifyEmailPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardContent className="pt-6">
        <Suspense>
          <Verify />
        </Suspense>
      </CardContent>
    </Card>
  );
}
