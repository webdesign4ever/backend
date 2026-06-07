import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UserResponseDto } from './dto/user.dto';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Get a user profile by id' })
  @ApiParam({ name: 'id', example: 1, type: Number })
  @ApiOkResponse({ description: 'User returned successfully.', type: UserResponseDto })
  @ApiNotFoundResponse({ description: 'User not found.' })
  async getUser(@Param('id') id: string) {
    const user = await this.usersService.findOneById(parseInt(id, 10));
    if (!user) throw new NotFoundException();
    return { id: user.id, email: user.email, name: user.name };
  }
}
