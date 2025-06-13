import { AutoMap } from "@automapper/classes";
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateCompanyDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  public name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  public catchPhrase: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
@AutoMap()
  public bs: string;
}