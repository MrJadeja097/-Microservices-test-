import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AutoMap } from '@automapper/classes';

export class CreatePostDto {
  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    minimum: 1,
    maximum: 100,
    example: 25,
    description: 'User Id for Post.',
  })
  @AutoMap()
  public userId: number;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    minimum: 1,
    maximum: 100,
    example: 11,
    description: 'Post Id.',
  })
  @AutoMap()
  public id: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    example: 'Post Title',
    description: 'Title of Post.',
  })
  @AutoMap()
  public title: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    required: true,
    example: 'This is a body of post.',
    description: 'Write the body of the post.',
  })
  @AutoMap()
  public body: string;
}
