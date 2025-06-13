import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { createUserDto } from '../dto/create Dtos/createUser.dto';
import { CreateUserResponseDto } from '../dto/createUserResponse.dto';
import { PostRequestUsers } from '../utils/PostRequestUsers';
import { UserDto } from '../dto/user.dto';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';

@Injectable()
export class CreateUserService {
  constructor(@Inject(getMapperToken()) private readonly mapper: Mapper) {}
  
  async createUser(createUserBody: createUserDto) {
    try {
      const createUserBodyMap = this.mapper.map(createUserBody, UserDto, createUserDto);
      
      
      const data: CreateUserResponseDto | HttpException =
        await PostRequestUsers<CreateUserResponseDto, createUserDto>(createUserBodyMap);

      if (data instanceof HttpException) {
        return new HttpException(
          'Error while creating User.',
          HttpStatus.BAD_REQUEST,
        );
      }

      data['message'] = 'user Created Successfully.';

      const createUserResponse = new CreateUserResponseDto();
      createUserResponse.id = data.id;
      createUserResponse.message = data.message;

      return createUserResponse;
    } catch (error) {
      console.log(error);

      return new HttpException(
        'Error while creating User.',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
