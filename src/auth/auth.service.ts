import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { plainToInstance } from 'class-transformer';
import { LoginAuthDto } from './dto/login-auth.dto';
import { TokenPayload } from '../types';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { JWT_ACCESS_EXPIRES_IN } from '../system/constants';

@Injectable()
export class AuthService {
  private readonly jwtAccessSecret: string;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    this.jwtAccessSecret = this.configService.get('JWT_SECRET')!;
  }

  private generateUserTokens({ sub, email }: TokenPayload) {
    const payload: TokenPayload = { sub, email };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.jwtAccessSecret,
      expiresIn: JWT_ACCESS_EXPIRES_IN,
    });

    return { accessToken };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException();
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException();
    }

    return user;
  }

  async login({ email, password }: LoginAuthDto) {
    const user = await this.validateUser(email, password);

    const { accessToken } = this.generateUserTokens({
      sub: user.id,
      email: user.email,
    });

    const userDto = plainToInstance(CreateUserDto, user, {
      excludeExtraneousValues: true,
    });

    return { accessToken, user: userDto };
  }
}
