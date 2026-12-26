import { Body, Controller, Delete, Get, Post, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { ZodResponse } from 'nestjs-zod';
import type { AuthUser } from '../auth/auth.factory.js';
import { CurrentUser } from '../auth/decorators.js';
import {
  AcceptConsentDto,
  ConsentDto,
  ConsentStatusDto,
  DataExportDto,
  DeletionRequestDto,
} from './privacy.dto.js';
import { PrivacyService } from './privacy.service.js';

type RequestWithId = Request & { id?: string };

/** Direitos do titular (LGPD, art. 18): aceite, exportação e exclusão. */
@ApiTags('privacy')
@Controller('me')
export class PrivacyController {
  constructor(private readonly privacy: PrivacyService) {}

  @Get('consents')
  @ZodResponse({ type: ConsentStatusDto, status: 200 })
  consentStatus(@CurrentUser() user: AuthUser) {
    return this.privacy.consentStatus(user.id);
  }

  @Post('consents')
  @ZodResponse({ type: ConsentDto, status: 201 })
  acceptConsent(@CurrentUser() user: AuthUser, @Body() body: AcceptConsentDto) {
    return this.privacy.acceptConsent(user.id, body);
  }

  @Get('export')
  @ZodResponse({ type: DataExportDto, status: 200 })
  exportData(@CurrentUser() user: AuthUser, @Req() req: RequestWithId) {
    return this.privacy.exportData(user.id, req.id);
  }

  @Delete()
  @ZodResponse({ type: DeletionRequestDto, status: 202 })
  requestDeletion(@CurrentUser() user: AuthUser, @Req() req: RequestWithId) {
    return this.privacy.requestDeletion(user.id, req.id);
  }
}
