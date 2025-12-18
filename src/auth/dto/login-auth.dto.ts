import { IsString, MaxLength, Min, MinLength } from "class-validator";

export class loginDto {
    @IsString()
    email:string;
    @IsString()
    @MaxLength(20)
    @MinLength(6)
    password:string;
}