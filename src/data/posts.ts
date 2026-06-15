export interface Post {
  id: number;
  image: string;
  likes: number;
  comments: number;
  secondaryDate: string;
  likes2: number;
  comments2: number;
  uploadDate: string;
}

const POST_COUNT = 19;

export const posts: Post[] = Array.from({ length: POST_COUNT }, (_, index) => ({
  id: index + 1,
  image: `/images/posts/post-${(index % 9) + 1}.png`,
  likes: 128,
  comments: 31,
  secondaryDate: '09-08-2016',
  likes2: 67,
  comments2: 22,
  uploadDate: '11-04-2016',
}));
