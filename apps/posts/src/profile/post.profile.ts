import { Mapper, MappingProfile, createMap } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { PostDto } from '../dto/Main Post Dto/posts.dto';
import { CreatePostDto } from '../dto/Request Post Dto/createPost.dto';
import { ResponsePostDto } from '../dto/Response Post Dto/respopnsePost.dto';
import { CreatePostResponseDto } from '../dto/Response Post Dto/createPostResponse.dto';

Injectable();
export class AutoMapperProfile extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }
  get profile(): MappingProfile {
    return (mapper) => {
        createMap(mapper, PostDto, CreatePostDto)
        createMap(mapper, PostDto, ResponsePostDto)
        createMap(mapper, ResponsePostDto, CreatePostResponseDto)
    };
  }
}
