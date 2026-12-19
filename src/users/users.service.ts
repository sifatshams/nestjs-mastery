import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    { id: 1, name: 'Sifat Bin Anwar', email: 'sifatbin.official@gmail.com' },
    { id: 2, name: 'Alif Bin Anwar', email: 'alifbin.official@gmail.com' },
    { id: 3, name: 'John Doe', email: 'johndoe2@yahoo.com' },
    { id: 4, name: 'Karim Ahmed', email: 'karim33@outlook.com' },
  ];

  createUser(user: any) {
    this.users.push(user);

    return {
      success: true,
      message: 'User created successfully',
      data: user,
    };
  }

  getAllUsers() {
    return this.users;
  }

  getUserById(id: number) {
    return this.users.find((user) => user.id === id);
  }
}
