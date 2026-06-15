import { MdModeComment } from 'react-icons/md';
import { FaHeart } from 'react-icons/fa';
import type { Post } from '../../data/posts';
import './styles.scss';

interface PostTileProps {
  post: Post;
}

export function PostTile({ post }: PostTileProps) {
  return (
    <li className="post-tile">
      <img className="post-tile__image" src={post.image} alt="Post preview" />

      <div className="post-tile__info">
        <div className="post-tile__row">
          <p className="post-tile__title">Today</p>
          <p className="post-tile__title">{post.secondaryDate}</p>
        </div>

        <div className="post-tile__row">
          <div className="post-tile__stats">
            <span className="post-tile__stat">
              <FaHeart className="post-tile__icon" />
              {post.likes}
            </span>
            <span className="post-tile__stat">
              <MdModeComment className="post-tile__icon" />
              {post.comments}
            </span>
          </div>
          <div className="post-tile__stats">
            <span className="post-tile__stat">
              <FaHeart className="post-tile__icon" />
              {post.likes2}
            </span>
            <span className="post-tile__stat">
              <MdModeComment className="post-tile__icon" />
              {post.comments2}
            </span>
          </div>
        </div>

        <div className="post-tile__row post-tile__row--upload">
          <p className="post-tile__upload">Image upload</p>
          <p className="post-tile__upload-date">{post.uploadDate}</p>
        </div>
      </div>
    </li>
  );
}
