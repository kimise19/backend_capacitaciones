import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { PaginatedUsersDto } from './dto/paginated-users.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Obtener lista de usuarios paginada' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Número de página (por defecto 1)' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Cantidad de elementos por página (por defecto 10)' })
  @ApiResponse({ status: 200, description: 'Lista paginada de usuarios', type: PaginatedUsersDto })
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.usersService.findAll(pageNum, limitNum);
  }
}
