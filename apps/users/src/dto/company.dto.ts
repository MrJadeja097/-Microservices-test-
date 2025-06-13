import { AutoMap } from "@automapper/classes";

export class CompanyDto {

  @AutoMap()
  public name: string;

  @AutoMap()
  public catchPhrase: string;

  @AutoMap()
  public bs: string;
}