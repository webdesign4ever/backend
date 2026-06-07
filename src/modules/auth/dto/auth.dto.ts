import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class SignupDto {
  @ApiProperty({ example: 'customer@example.com' })
  email!: string;

  @ApiProperty({ example: 'strongPassword123' })
  password!: string;

  @ApiPropertyOptional({ example: 'Ali Khan' })
  name?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'customer@example.com' })
  email!: string;

  @ApiProperty({ example: 'strongPassword123' })
  password!: string;
}

export class AuthUserDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 'customer@example.com' })
  email!: string;

  @ApiPropertyOptional({ example: 'Ali Khan' })
  name?: string;
}

export class AuthResponseDto {
  @ApiProperty({ type: AuthUserDto })
  user!: AuthUserDto;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoiY3VzdG9tZXJAZXhhbXBsZS5jb20ifQ.signature',
  })
  token!: string;
}
