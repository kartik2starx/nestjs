import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserDto } from 'src/user/dto/user.dto';
import { loginDto } from './dto/login-auth.dto';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('Register')
  async RegisterUser(@Body() dto:UserDto){
     return this.authService.register(dto)
  }
   @Throttle({ default: { limit: 5, ttl: 300000 } })
  @Post('login')
  async LoginUser(@Body() dto:loginDto){
    return this.authService.login(dto)
  }

 
}
