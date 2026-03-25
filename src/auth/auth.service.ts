import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@Injectable()
export class AuthService {
  // Datos quemados para ejemplo
  private readonly users = [
    { email: 'juan@example.com', password: 'password123' },
    { email: 'maria@example.com', password: 'maria456' },
  ];

  login(loginDto: LoginDto): LoginResponseDto {
    const user = this.users.find(
      u => u.email === loginDto.email && u.password === loginDto.password,
    );
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    // Token simulado
    return {
      accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      tokenType: 'Bearer',
    };
  }
}
