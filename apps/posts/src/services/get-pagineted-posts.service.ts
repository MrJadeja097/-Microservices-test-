import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';
import { PostDto } from '../dto/Main Post Dto/posts.dto';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';

@Injectable()
export class GetPaginetedPostsService {
  constructor(@Inject(getMapperToken()) private mapper: Mapper){}
  async getPaginatedPosts(
    page: number,
    limit: number,
  ): Promise<ResponsePostDto[] | HttpException> {
    try {
      const data: ResponsePostDto[] | HttpException = await GetPost<ResponsePostDto[]>(undefined, undefined, page, limit);

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let paginatedPostData: ResponsePostDto[] = [];
      data.forEach((element) => {
        let postResponses = this.mapper.map(element, PostDto, ResponsePostDto)

        paginatedPostData.push(postResponses);
      });
      return paginatedPostData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
