import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dto/Request Post Dto/createPost.dto';
import { CreatePostResponseDto } from '../dto/Response Post Dto/createPostResponse.dto';
import { sendPostRequest } from '../Post Utils/PostRequestPosts';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PostDto } from '../dto/Main Post Dto/posts.dto';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';

@Injectable()
export class CreatePost {
  constructor(@Inject(getMapperToken()) private readonly mapper: Mapper) {}
  async createPost(createPostBody: CreatePostDto) {
    try {      
      let createPostBodyMap = this.mapper.map(createPostBody, PostDto, CreatePostDto)
      
      const data: ResponsePostDto | HttpException = await sendPostRequest<ResponsePostDto,CreatePostDto>(createPostBodyMap);

      if (data instanceof HttpException) {
        return new HttpException(
          'Error while creating Post.',
          HttpStatus.BAD_REQUEST,
        );
      }

      data['message'] = 'Post Created Successfully.';

      const createPostResponse = this.mapper.map(data,ResponsePostDto, CreatePostResponseDto)


      return createPostResponse;
    } catch (error) {
      console.log(error);
      
      return new HttpException(
        'Error while creating Post.',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
