import { AutoMap } from "@automapper/classes";

export class CompanyResponseDto {

  @AutoMap()
  public name: string;

  @AutoMap()
  public catchPhrase: string;

  @AutoMap()
  public bs: string;
}