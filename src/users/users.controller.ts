import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}
  @Get()
  getUser() {
    return this.usersService.getUsers();
  }

  @Post('create')
  @HttpCode(201)
  createUser(@Body() body:any) {
    return {
      success: true,
      message: 'User created successfully',
      data: {
        body
      }
    }
  }

  
}
