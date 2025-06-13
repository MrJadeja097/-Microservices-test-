import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';
import { GetPost } from '../Post Utils/getPostData';
import { getMapperToken } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { PostDto } from '../dto/Main Post Dto/posts.dto';


@Injectable()
export class GetAllPosts {
  constructor(@Inject(getMapperToken()) private mapper:Mapper){}
  async getAllPosts(): Promise<ResponsePostDto[] | HttpException> {
    try {
      const data: ResponsePostDto[] | HttpException =
        await GetPost<ResponsePostDto[]>();

      if (data instanceof HttpException) {
        return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
      }
      let allPostData: ResponsePostDto[] = [];
      data.forEach((element) => {
        let postResponses = this.mapper.map(element, PostDto, ResponsePostDto)

        // postResponses.id = element.id;
        // postResponses.userId = element.userId;
        // postResponses.title = element.title;
        // postResponses.body = element.body;

        allPostData.push(postResponses);
      });
      return allPostData;
    } catch (error) {
      return new HttpException('NOT FOUND ANY DATA.', HttpStatus.NOT_FOUND);
    }
  }
}
