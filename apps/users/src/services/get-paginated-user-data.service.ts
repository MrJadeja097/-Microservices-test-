import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { UserDto } from '../dto/user.dto';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';

@Injectable()
export class GetPaginatedUserDataService {
  constructor(@Inject(getMapperToken()) private mapper: Mapper){}
      async getPaginatedUsers(page : number, limit : number): Promise<UserResponseDto[] | HttpException> {
        try {
          const data: UserResponseDto[] | HttpException =
            await GetRequestUsers<UserResponseDto[]>(undefined, page, limit);
    
          if (data instanceof HttpException) {
            return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
          }
          let allUserData: UserResponseDto[] = [];
          data.forEach((element) => {
            let userResponses = this.mapper.map(element, UserDto, UserResponseDto)
            
            allUserData.push(userResponses);
          });
          return allUserData;
        } catch (error) {
          return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
        }
      }
}
