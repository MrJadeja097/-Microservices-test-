import { AutoMap } from "@automapper/classes";
import { GeoResponseDto } from "./geoRespopnse.dto";

export class AddressResponseDto {

  @AutoMap()
  public street: string;

  @AutoMap()
  public suite: string;

  @AutoMap()
  public city: string;

  @AutoMap()
  public zipcode: number;

  @AutoMap()
  public geo: GeoResponseDto;
}