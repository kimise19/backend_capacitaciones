import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { PaginatedUsersDto } from './dto/paginated-users.dto';

@Injectable()
export class UsersService {
  private users: UserDto[] = [
    { id: 1, name: 'Juan Perez', email: 'juan@example.com' },
    { id: 2, name: 'Maria Gomez', email: 'maria@example.com' },
    { id: 3, name: 'Carlos Ruiz', email: 'carlos@example.com' },
  ];

  findAll(page: number = 1, limit: number = 10): PaginatedUsersDto {
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedUsers = this.users.slice(start, end);
    return {
      data: paginatedUsers,
      total: this.users.length,
      page,
      limit,
      totalPages: Math.ceil(this.users.length / limit),
    };
  }
}
