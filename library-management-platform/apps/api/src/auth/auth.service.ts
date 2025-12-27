import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as argon2 from 'argon2';
import { RegisterDto, LoginDto } from './dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new BadRequestException('Email already registered');
    const passwordHash = await argon2.hash(dto.password);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        firstName: dto.firstName,
        lastName: dto.lastName
      }
    });
    return this.signTokens(user.id, user.email, user.role);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const valid = await argon2.verify(user.passwordHash, dto.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    return this.signTokens(user.id, user.email, user.role);
  }

  async me(userId: string) {
    return this.prisma.user.findUnique({ where: { id: userId } });
  }

  private signTokens(sub: string, email: string, role: string) {
    const access = this.jwt.sign({ sub, email, role, type: 'access' }, {
      secret: process.env.JWT_ACCESS_SECRET || 'access',
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m'
    });
    const refresh = this.jwt.sign({ sub, email, role, type: 'refresh' }, {
      secret: process.env.JWT_REFRESH_SECRET || 'refresh',
      expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d'
    });
    return { access, refresh };
  }
}
