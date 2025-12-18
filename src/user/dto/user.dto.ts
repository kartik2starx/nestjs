import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength, ValidateNested } from "class-validator";

export class CreateUserSettingsDto{
    @IsOptional()
    @IsBoolean()
    receiveNotifications?:boolean;
    @IsOptional()
    @IsBoolean()
    receiveEmails?:boolean;
    @IsOptional()
    @IsBoolean()
    receiveSMS?:boolean;
}
export class UserDto{
    @IsString()
    @IsNotEmpty()
    username:string;
    @IsString()
    @IsNotEmpty()
    email:string;
    @IsString()
    @IsOptional()
    displayName?:string;
    @IsString()
    @IsOptional()
    avatarUrl?:string
    @IsOptional()   
    @ValidateNested()  
    settings?:CreateUserSettingsDto;

    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    @MinLength(8)
    password:string;
}