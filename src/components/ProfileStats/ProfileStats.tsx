import {posts} from '../../data/posts';
import './styles.scss';

const SECONDARY_STATS = [
    {label: 'followers', value: '11,787'},
    {label: 'following', value: '112'},
];

export function ProfileStats() {
    return (
        <div className="profile-stats">
            <p className="profile-stats__text">
                <span className="profile-stats__item">{posts.length} </span>
                posts
            </p>
            {SECONDARY_STATS.map((stat) => (
                <p className="profile-stats__text" key={stat.label}>
        <span className="profile-stats__item">
          {stat.value}
        </span>
                    {stat.label}
                </p>
            ))}
        </div>
    );
}
