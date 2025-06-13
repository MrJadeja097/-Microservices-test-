import { AutoMap } from "@automapper/classes";

export class GeoDto {
  @AutoMap()
  public lat: number;

  @AutoMap()
  public lng: number;
}
