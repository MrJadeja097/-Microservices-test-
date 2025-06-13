import { AutoMap } from '@automapper/classes';
import { AddressResponseDto } from './addressResponse.dto';
import { CompanyResponseDto } from './companyResponse.dto';

export class CustomeUserResponseDto {
//   @AutoMap()
  public id: number;

//   @AutoMap()
  public name: string;

//   @AutoMap()
  public username: string;

  @AutoMap()
  public email: string;

  @AutoMap()
  public address: AddressResponseDto;

  @AutoMap()
  public phone: number;

  @AutoMap()
  public website: string;
  
  @AutoMap()
  public company: CompanyResponseDto;
}
