import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { Post } from './entities/post.entity';
import { User } from '../users/entities/user.entity';
import { CACHE_KEY } from '../system/constants';

// const CACHE_KEY = 'all_posts';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,

    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(userId: number, dto: CreatePostDto) {
    const post = this.postsRepository.create({
      ...dto,
      user: { id: userId } as User, // зв'язок через userId
    });
    const savedPost = this.postsRepository.save(post);
    await this.cacheManager.del(CACHE_KEY);

    return savedPost;
  }

  async findAll() {
    const cached = await this.cacheManager.get(CACHE_KEY);

    if (cached) {
      return cached;
    }

    const posts = await this.postsRepository.find({
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
    await this.cacheManager.set(CACHE_KEY, posts);

    return posts;
  }
}
