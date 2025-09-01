import { Test, TestingModule } from '@nestjs/testing';
import { PostsService } from './posts.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Post } from './entities/post.entity';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { mockPost, mockUser } from '../../test/test-data';
import { CACHE_KEY } from '../system/constants';

describe('PostsService', () => {
  let service: PostsService;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  let repo: Repository<Post>;
  let cache: Cache;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: getRepositoryToken(Post),
          useValue: {
            find: jest.fn().mockResolvedValue([mockPost]),
            save: jest.fn().mockResolvedValue(mockPost),
            create: jest.fn().mockReturnValue(mockPost),
          },
        },
        {
          provide: CACHE_MANAGER,
          useValue: {
            get: jest.fn().mockResolvedValue(null),
            set: jest.fn(),
            del: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
    repo = module.get(getRepositoryToken(Post));
    cache = module.get<Cache>(CACHE_MANAGER);
  });

  it('should return posts and set cache', async () => {
    const posts = await service.findAll(1);
    expect(posts).toEqual([mockPost]);
    expect(cache.set).toHaveBeenCalled();
  });

  it('should create post and invalidate cache', async () => {
    const post = await service.create(mockUser.id, { text: 'Evil Is Evil.' });
    expect(post).toEqual(mockPost);
    expect(cache.del).toHaveBeenCalledWith(`${CACHE_KEY}:${mockUser.id}`);
  });
});
