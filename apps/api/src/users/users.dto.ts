import { UpdateProfileInput, UserProfile } from '@repo/contracts';
import { createZodDto } from 'nestjs-zod';

export class UserProfileDto extends createZodDto(UserProfile, { codec: true }) {}
export class UpdateProfileDto extends createZodDto(UpdateProfileInput) {}
