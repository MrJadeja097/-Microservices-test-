import { AutoMap } from '@automapper/classes';

export class ResponsePostDto {
  
  @AutoMap()
  public userId: number;
  
  @AutoMap()
  public id: number;
  
  @AutoMap()
  public title: string;
  
  @AutoMap()
  public body: string;

  @AutoMap()
  public message?: string;
}
