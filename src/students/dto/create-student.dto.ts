import { IsString, IsEmail, IsOptional, IsEnum, IsDateString, Length } from 'class-validator';
import { BugStatus } from '../enums/bug-status.enum';

export class CreateStudentDto {
  @IsString()
  @Length(1, 100)
  first_name: string;

  @IsString()
  @Length(1, 100)
  last_name: string;

  @IsOptional()
  @IsString()
  @Length(1, 6)
  gender?: string;

  @IsOptional()
  @IsDateString()
  date_of_birth?: Date;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  country_of_birth?: string;

  @IsEnum(BugStatus)
  bug: BugStatus;
}