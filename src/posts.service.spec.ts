import { Post, PostsService } from './posts.service';

describe('PostsService', () => {
  let postsService: PostsService;
  const post: Omit<Post, 'id' | 'date'> = {
    text: 'Mocked post',
  };

  beforeEach(async () => {
    postsService = new PostsService();

    postsService.create({ text: 'Some pre-existing post' });
  });

  it('should add a new post', () => {
    const createdPost = postsService.create(post);

    expect(createdPost).toEqual({
      id: '2',
      text: post.text,
      date: expect.any(String),
    });
    expect(postsService.find(createdPost.id)).toEqual(createdPost);
  });

  it('should find a post', () => {
    const createdPost = postsService.create(post);

    expect(postsService.find(createdPost.id)).toEqual(createdPost);
    expect(postsService.find('1')).toMatchObject({
      id: '1',
      text: 'Some pre-existing post',
    });
    expect(postsService.find('999')).toBeUndefined();
  });
});
