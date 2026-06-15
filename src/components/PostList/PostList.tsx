import type { Post } from '../../data/posts';
import { PostRow } from '../PostRow/PostRow';
import { PostTile } from '../PostTile/PostTile';
import './styles.scss';

export type ViewMode = 'rows' | 'tiles';

interface PostListProps {
  posts: Post[];
  viewMode: ViewMode;
}

export function PostList({ posts, viewMode }: PostListProps) {
  if (posts.length === 0) {
    return <p className="post-list__empty">No posts found for the selected dates.</p>;
  }

  return (
    <ul className={`post-list post-list--${viewMode}`}>
      {posts.map((post) =>
        viewMode === 'rows' ? <PostRow key={post.id} post={post} /> : <PostTile key={post.id} post={post} />
      )}
    </ul>
  );
}
