import { AutoMap } from "@automapper/classes";

export class GeoResponseDto {
  @AutoMap()
  public lat: number;

  @AutoMap()
  public lng: number;
}
