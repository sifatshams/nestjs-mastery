import { Body, Controller, Get, HttpCode, Post, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    return {
      page,
      limit,
    };
  }

  @Post('create')
  @HttpCode(201)
  createUser(@Body() body: any) {
    return {
      success: true,
      message: 'User created successfully',
      data: {
        body,
      },
    };
  }
}
