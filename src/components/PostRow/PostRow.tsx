import { MdModeComment } from 'react-icons/md';
import { FaHeart } from 'react-icons/fa';
import type { Post } from '../../data/posts';
import './styles.scss';

interface PostRowProps {
  post: Post;
}

export function PostRow({ post }: PostRowProps) {
  return (
    <li className="post-row">
      <img className="post-row__thumbnail" src={post.image} alt="Post preview" />

      <div className="post-row__group">
        <p className="post-row__title">Today</p>
        <div className="post-row__stats">
          <span className="post-row__stat">
            <FaHeart className="post-row__icon" />
            {post.likes}
          </span>
          <span className="post-row__stat">
            <MdModeComment className="post-row__icon" />
            {post.comments}
          </span>
        </div>
      </div>

      <div className="post-row__group">
        <p className="post-row__title">{post.secondaryDate}</p>
        <div className="post-row__stats">
          <span className="post-row__stat">
            <FaHeart className="post-row__icon" />
            {post.likes2}
          </span>
          <span className="post-row__stat">
            <MdModeComment className="post-row__icon" />
            {post.comments2}
          </span>
        </div>
      </div>

      <div className="post-row__group">
        <p className="post-row__title">Image upload</p>
        <p className="post-row__subdate">{post.uploadDate}</p>
      </div>
    </li>
  );
}
