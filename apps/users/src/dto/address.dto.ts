import { AutoMap } from "@automapper/classes";
import { GeoDto } from "./geo.dto";

export class AddressDto {

  @AutoMap()
  public street: string;

  @AutoMap()
  public suite: string;

  @AutoMap()
  public city: string;

  @AutoMap()
  public zipcode: number;

  @AutoMap()
  public geo: GeoDto
}