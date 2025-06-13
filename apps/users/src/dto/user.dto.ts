import { AutoMap } from '@automapper/classes';
import { AddressDto } from './address.dto';
import { CompanyDto } from './company.dto';

export class UserDto {
  @AutoMap()
  public id: number;

  @AutoMap()
  public name: string;

  @AutoMap()
  public username: string;

  @AutoMap()
  public email: string;

  @AutoMap()
  public address: AddressDto;

  @AutoMap()
  public phone: number;

  @AutoMap()
  public website: string;
  
  @AutoMap()
  public company: CompanyDto;
}