import { Global, Module } from '@nestjs/common';
import { loadEnv } from './load-env.js';

/** Token de injeção das variáveis validadas: `@Inject(ENV) private readonly env: Env`. */
export const ENV = Symbol('ENV');

@Global()
@Module({
  providers: [{ provide: ENV, useFactory: loadEnv }],
  exports: [ENV],
})
export class ConfigModule {}
