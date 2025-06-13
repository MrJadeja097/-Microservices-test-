import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateGeoDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  public lat: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  public lng: number;
}