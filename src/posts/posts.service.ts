import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { Post } from './entities/post.entity';
import { User } from '../users/entities/user.entity';
import { CACHE_KEY } from '../system/constants';
import { CreateUserDto } from '../users/dto/create-user.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,

    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(userId: number, dto: CreatePostDto) {
    const cacheKey = `${CACHE_KEY}:${userId}`;

    const post = this.postsRepository.create({
      ...dto,
      user: { id: userId } as User,
    });
    const savedPost = this.postsRepository.save(post);
    await this.cacheManager.del(cacheKey);

    return savedPost;
  }

  async findAll(userId: CreateUserDto['id']) {
    const cacheKey = `${CACHE_KEY}:${userId}`;
    const cached = await this.cacheManager.get(cacheKey);

    if (cached) {
      return cached;
    }

    const posts = await this.postsRepository.find({
      where: userId ? { user: { id: userId } } : {},
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
    await this.cacheManager.set(cacheKey, posts);

    return posts;
  }
}
