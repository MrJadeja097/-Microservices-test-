import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';import { GetRequestUsers } from '../utils/GetRequesrUsers';
import { UserDto } from '../dto/user.dto';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';
import { UserResponseDto } from '../dto/response Dtos/userResponse.dto';

@Injectable()
export class GetUserByIdService {
  constructor(@Inject(getMapperToken()) private mapper: Mapper) {}

  async getUserById(id: number): Promise<UserResponseDto | HttpException> {
    try {
      const data: UserResponseDto | HttpException =
        await GetRequestUsers<UserResponseDto>(id);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let userResponses = this.mapper.map(data, UserDto, UserResponseDto);
      return userResponses;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
