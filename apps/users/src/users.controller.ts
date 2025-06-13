import {Body,Controller,Get,HttpException,Param,Post} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GetAllUserService } from './services/get-all-user.service';
import { GetUserByIdService } from './services/get-user-by-id.service';
import { CreateUserService } from './services/create-user.service';
import { createUserDto } from './dto/create Dtos/createUser.dto';
import { CreateUserResponseDto } from './dto/createUserResponse.dto';
import { GetPaginatedUserDataService } from './services/get-paginated-user-data.service';
import { UserResponseDto } from './dto/response Dtos/userResponse.dto';
import { GetUserAndServiceDataService } from './services/get-user-and-posts-data.service';

@ApiTags('Users from JsonPlaceHolder')
@Controller('users')
export class UserController {
  constructor(
    private allUsers: GetAllUserService,
    private userById: GetUserByIdService,
    private createUser : CreateUserService,
    private paginatedUserData : GetPaginatedUserDataService,
    private getUserAndServiceDataService : GetUserAndServiceDataService
  ) {}

  @Get('all')
  async getAllUsers(): Promise<UserResponseDto[] | HttpException> {
    return await this.allUsers.getAllUsers();
  }

  @Get(':id')
  getUserById(@Param('id') id: number): Promise<UserResponseDto | HttpException> {
    return this.userById.getUserById(id);
  }

  @Post('add')
  createNewUser(
    @Body() userDto: createUserDto,
  ): Promise< CreateUserResponseDto| HttpException> {
    return this.createUser.createUser(userDto);
  }

  @Get('/:page/:limit')
  paginetedUsers(
    @Param('page') page: number,
    @Param('limit') limit: number,
  ): Promise<HttpException | UserResponseDto[]> {
    return this.paginatedUserData.getPaginatedUsers(page, limit);
  }

  @Get('/user/posts/:userId')
  userWithPostData(@Param('userId') userId: number){
    return this.getUserAndServiceDataService.getUserAndPostsData(userId)
  }
}
