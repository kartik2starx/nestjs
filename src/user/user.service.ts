import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/User.schema';
import { Model } from 'mongoose';
import { UserDto } from './dto/user.dto';
import { updateUserDto } from './dto/updateUser.dto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';


@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>,
    @Inject(CACHE_MANAGER) private cacheManager:Cache) { }

  async createUser(createUserDto: UserDto) {
    const existingUser = await this.userModel.findOne({
      username: createUserDto.username,
    });
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }
    const newUser = new this.userModel(createUserDto);
    return newUser.save();
  }

  async getAllUser() {
  const cacheKey = 'getAllUsers';
  const cachedUsers = await this.cacheManager.get<User[]>(cacheKey);
  if (cachedUsers) {
    console.log("cached");
    
    return cachedUsers;
  }
  const users = await this.userModel.find();
  await this.cacheManager.set(cacheKey, users, 6000);
  return users;
}


  getUserById(id: string) {
    return this.userModel.findById(id);
  }

  getUserByEmail(email: string, username?: string) {
    return this.userModel.findOne({ email })
  }

  updateUser(id: string, updateUserDto: updateUserDto) {
    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
  }

  deleteUser(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }

  async createAvatar(id: string, avatarUrl: string) {
    return await this.userModel.findByIdAndUpdate(
      id,
      { avatarUrl },
      { new: true },
    );
  }




}
