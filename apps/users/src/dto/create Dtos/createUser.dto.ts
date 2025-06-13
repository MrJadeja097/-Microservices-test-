import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';
import { CreateAddressDto } from './createAddress.dto';
import { CreateCompanyDto } from './createCompany.dto';
import { AutoMap } from '@automapper/classes';

export class createUserDto {
  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public id: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public username: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public email: string;

  @ApiProperty({ required: true, type: () => CreateAddressDto })
  @AutoMap()
  public address: CreateAddressDto;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public phone: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public website: string;

  @ApiProperty({ required: true, type: () => CreateCompanyDto })
  @AutoMap()
  public company: CreateCompanyDto;
}
