import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class updateUserDto{
        @IsString()
        @IsOptional()
        displayName?:string;
        @IsString()
        @IsOptional()
        avatarUrl?:string
}