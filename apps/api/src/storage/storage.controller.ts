import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ZodResponse } from 'nestjs-zod';
import type { AuthUser } from '../auth/auth.factory.js';
import { CurrentUser } from '../auth/decorators.js';
import {
  ConfirmUploadDto,
  CreateUploadDto,
  DownloadLinkDto,
  UploadTicketDto,
} from './storage.dto.js';
import { StorageService } from './storage.service.js';

@ApiTags('uploads')
@Controller('uploads')
export class StorageController {
  constructor(private readonly storage: StorageService) {}

  @Post()
  @ZodResponse({ type: UploadTicketDto, status: 201 })
  create(@CurrentUser() user: AuthUser, @Body() body: CreateUploadDto) {
    return this.storage.createUpload(user.id, body);
  }

  @Post('confirm')
  @ZodResponse({ type: DownloadLinkDto, status: 200 })
  confirm(@CurrentUser() user: AuthUser, @Body() body: ConfirmUploadDto) {
    return this.storage.confirmUpload(user.id, body.key);
  }
}
