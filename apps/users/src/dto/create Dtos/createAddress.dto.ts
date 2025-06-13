import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { CreateGeoDto } from './createGeo.dto';
import { AutoMap } from '@automapper/classes';

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public street: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public suite: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public city: string;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty()
  @AutoMap()
  public zipcode: number;

  @ApiProperty({ required: true, type: () => CreateGeoDto })
  @AutoMap()
  public geo: CreateGeoDto;
}
