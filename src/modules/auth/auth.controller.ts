import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { AuthResponseDto, LoginDto, SignupDto } from './dto/auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Create a new customer account' })
  @ApiCreatedResponse({ description: 'Account created successfully.', type: AuthResponseDto })
  @ApiBadRequestResponse({ description: 'Email is already registered or request data is invalid.' })
  async signup(@Body() body: SignupDto) {
    try {
      return await this.authService.signup(body.email, body.password, body.name);
    } catch (err: any) {
      throw new HttpException(err.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Post('login')
  @ApiOperation({ summary: 'Sign in with email and password' })
  @ApiCreatedResponse({ description: 'Login successful.', type: AuthResponseDto })
  @ApiUnauthorizedResponse({ description: 'Invalid credentials.' })
  async login(@Body() body: LoginDto) {
    try {
      return await this.authService.login(body.email, body.password);
    } catch (err: any) {
      throw new HttpException(err.message, HttpStatus.UNAUTHORIZED);
    }
  }
}
