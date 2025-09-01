import {
  Controller,
  Post as PostMethod,
  Body,
  Get,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { CreateUserDto } from '../users/dto/create-user.dto';

@ApiTags('posts')
@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  // @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create post' })
  @ApiBody({ type: CreatePostDto })
  @PostMethod()
  async create(@Req() req: any, @Body() dto: CreatePostDto) {
    return this.postsService.create(req.user.userId, dto);
  }

  @ApiOperation({ summary: 'Get all posts' })
  @Get()
  async list(@Query('userId') userId: CreateUserDto['id']) {
    return this.postsService.findAll(userId);
  }
}
