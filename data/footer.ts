// ЗАГЛУШКА: посты Instagram — статичные картинки. BACKEND: последние посты ленты.
export type InstaPost = { img: number; type: 'carousel' | 'reels' };

export const INSTA_POSTS: InstaPost[] = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((img, i) => ({
  img,
  type: i % 2 === 0 ? 'carousel' : 'reels',
}));
