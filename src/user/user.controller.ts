import {
  Body,
  ConflictException,
  Controller,
  Delete,
  FileTypeValidator,
  Get,
  HttpException,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { log } from 'console';
import mongoose from 'mongoose';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Max } from 'class-validator';
import { extname } from 'path';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  getAllUser() {
  const users = this.userService.getAllUser();
  return users;
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    const isVaild = mongoose.Types.ObjectId.isValid(id);
    if (!isVaild) {
      throw new HttpException('Invalid User Id', 400);
    }
    const user = await this.userService.getUserById(id);
    if (!user) {
      throw new HttpException('User Not Found', 404);
    }

    return user;
  }

  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UserDto) {
    const updateuser = await this.userService.updateUser(id, updateUserDto);
    const isVaild = mongoose.Types.ObjectId.isValid(id);
    if (!isVaild) {
      throw new HttpException('Invalid User Id', 400);
    }
    const user = await this.userService.getUserById(id);
    if (!user) {
      throw new HttpException('User Not Found', 404);
    }
    if (!updateuser) {
      throw new HttpException('User Not Found', 404);
    }
    return updateuser;
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    const isVaild = mongoose.Types.ObjectId.isValid(id);
    if (!isVaild) {
      throw new HttpException('Invalid User Id', 400);
    }
    const user = await this.userService.getUserById(id);
    if (!user) {
      throw new HttpException('User Not Found', 404);
    }
    return this.userService.deleteUser(id);
  }

  @Post('upload/:id')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = extname(file.originalname);
          cb(null, uniqueName + ext);
        },
      }),
    }),
  )
  async uploadFile(
    @Param('id') id: string,
    @UploadedFile(
      new ParseFilePipe({
        fileIsRequired: true,
        validators: [
          new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const avatarUrl = `/uploads/${file.filename}`;
    const updateUser = this.userService.createAvatar(id, avatarUrl);
    console.log(updateUser);

    return {
      message: 'File uploaded successfully',
      avatarUrl,
      data: await updateUser,
    };
  }



}
