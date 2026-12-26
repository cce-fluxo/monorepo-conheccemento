import { Injectable, NotFoundException } from '@nestjs/common';
import type { UpdateProfileInput } from '@repo/contracts';
import { PrismaService } from '../prisma/prisma.service.js';

const PROFILE_SELECT = {
  id: true,
  name: true,
  email: true,
  emailVerified: true,
  image: true,
  role: true,
  createdAt: true,
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: PROFILE_SELECT,
    });
    if (!user) throw new NotFoundException('Usuário não encontrado.');
    return { ...user, role: user.role === 'admin' ? ('admin' as const) : ('user' as const) };
  }

  /** O usuário só altera o próprio perfil; papel e e-mail não mudam por aqui. */
  async updateProfile(userId: string, input: UpdateProfileInput) {
    await this.prisma.user.update({ where: { id: userId }, data: input });
    return this.getProfile(userId);
  }
}
