import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';
import { Mapper } from '@automapper/core';
import { getMapperToken } from '@automapper/nestjs';
import { PostDto } from '../dto/Main Post Dto/posts.dto';

@Injectable()
export class GetPostById {
  constructor(@Inject(getMapperToken()) private mapper: Mapper) {}
  async getPostsByUserId(id: number): Promise<ResponsePostDto | HttpException> {
    try {
      const data: ResponsePostDto | HttpException =
        await GetPost<ResponsePostDto>(id);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }

      let postResponses = this.mapper.map(data, PostDto,ResponsePostDto)

      return postResponses;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
