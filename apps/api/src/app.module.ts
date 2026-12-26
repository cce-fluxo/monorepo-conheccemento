import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { LoggerModule } from 'nestjs-pino';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';
import { AdminModule } from './admin/admin.module.js';
import { AuditModule } from './audit/audit.module.js';
import { clientIpMiddleware, createAuth } from './auth/auth.factory.js';
import { ProblemDetailsFilter } from './common/filters/problem-details.filter.js';
import { loggerParams } from './common/logger.js';
import { ConfigModule, ENV } from './config/config.module.js';
import type { Env } from './config/env.js';
import type { PrismaClient } from './generated/prisma/client.js';
import { HealthModule } from './health/health.module.js';
import { MailModule } from './mail/mail.module.js';
import { MailService } from './mail/mail.service.js';
import { NotesModule } from './notes/notes.module.js';
import { AUTH_PRISMA, PrismaModule } from './prisma/prisma.module.js';
import { PrivacyModule } from './privacy/privacy.module.js';
import { StorageModule } from './storage/storage.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    ConfigModule,
    LoggerModule.forRootAsync({ inject: [ENV], useFactory: (env: Env) => loggerParams(env) }),
    PrismaModule,
    MailModule,
    // Better Auth: rotas em /api/auth e guard global (toda rota exige sessão).
    AuthModule.forRootAsync({
      inject: [AUTH_PRISMA, ENV, MailService],
      useFactory: (prisma: PrismaClient, env: Env, mail: MailService) => ({
        auth: createAuth({ prisma, env, mail }),
        middleware: clientIpMiddleware,
        bodyParser: {
          json: { limit: '1mb' },
          urlencoded: { limit: '1mb', extended: true },
          // req.rawBody para conferir assinatura de webhooks.
          rawBody: true,
        },
      }),
    }),
    // Limite global por IP; rotas sensíveis ganham limites próprios.
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    ScheduleModule.forRoot(),
    AuditModule,
    PrivacyModule,
    StorageModule,
    HealthModule,
    UsersModule,
    AdminModule,
    NotesModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_PIPE, useClass: ZodValidationPipe },
    { provide: APP_INTERCEPTOR, useClass: ZodSerializerInterceptor },
    { provide: APP_FILTER, useClass: ProblemDetailsFilter },
  ],
})
export class AppModule {}
