import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { UserDto } from 'src/user/dto/user.dto';
import * as argon2 from 'argon2'
import { loginDto } from './dto/login-auth.dto';
@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwt: JwtService,
  ) { }

  async register(dto: UserDto) {
    const exists = await this.userService.getUserByEmail(dto.email);
    if (exists) {
      throw new ConflictException('Email Already Taken');
    }
    console.log(dto);

    const hash = await argon2.hash(dto.password)
    return { message: "User Created Successfuly", data: await this.userService.createUser({ ...dto, password: hash }) }
  }
  
  async login(dto: any) {
    const user = await this.userService.getUserByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const pwMatches = await argon2.verify(user.password, dto.password);
    // console.log(pwMatches);

    if (!pwMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      email: user.email,
      id: user._id,
    };

    const token = await this.jwt.signAsync(payload);

    return {
      message: 'Login successful',
      access_token: token,
      user,
    };
  }
}
