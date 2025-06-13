import { AutoMap } from "@automapper/classes";

export class CreatePostResponseDto {
  @AutoMap()
  public id: number;

  @AutoMap()
  public message: string;
}
