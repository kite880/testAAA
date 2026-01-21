import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  private readonly validCredentials = {
    username: 'admin',
    password: 'password123',
  };

  constructor(private jwtService: JwtService) {}

  async login(
    username: string,
    password: string,
  ): Promise<{ access_token: string }> {
    if (
      username !== this.validCredentials.username ||
      password !== this.validCredentials.password
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { username, sub: 'admin-user-id' };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
