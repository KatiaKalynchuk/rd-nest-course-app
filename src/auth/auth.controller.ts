import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginAuthDto } from './dto/login-auth.dto';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiOperation({ summary: 'Login (create token)' })
  @ApiResponse({ status: 201, description: 'Access token created' })
  @ApiBody({ type: LoginAuthDto })
  @Post('token')
  async token(@Body() body: LoginAuthDto) {
    return this.authService.login(body);
  }
}
