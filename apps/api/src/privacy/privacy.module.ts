import { Global, Module } from '@nestjs/common';
import { PrivacyController } from './privacy.controller.js';
import { PrivacyRegistry } from './privacy.registry.js';
import { PrivacyService } from './privacy.service.js';
import { RetentionJob } from './retention.job.js';

@Global()
@Module({
  controllers: [PrivacyController],
  providers: [PrivacyRegistry, PrivacyService, RetentionJob],
  exports: [PrivacyRegistry, PrivacyService],
})
export class PrivacyModule {}
