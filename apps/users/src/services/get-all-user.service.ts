import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { UserDto } from '../dto/user.dto';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';
import { CustomeUserResponseDto } from '../dto/response Dtos/customeResponse.dto';

@Injectable()
export class GetAllUserService {
    constructor(@Inject(getMapperToken()) private readonly mapper: Mapper) {}
  
  async getAllUsers(): Promise<UserResponseDto[] | HttpException> {
    try {
      const data: UserResponseDto[] | HttpException =
        await GetRequestUsers<UserResponseDto[]>();

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let allUserData: UserResponseDto[] = [];
      data.forEach((element) => {


        const userResponses = this.mapper.map(element, UserDto, CustomeUserResponseDto);
        allUserData.push(userResponses);
      });
      return allUserData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
