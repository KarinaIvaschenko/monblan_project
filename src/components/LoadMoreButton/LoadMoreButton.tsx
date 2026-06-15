import './styles.scss';

interface LoadMoreButtonProps {
  onClick: () => void;
  loading: boolean;
}

export function LoadMoreButton({ onClick, loading }: LoadMoreButtonProps) {
  return (
    <button type="button" className="load-more" onClick={onClick} disabled={loading}>
      {loading ? 'LOADING...' : 'LOAD MORE'}
    </button>
  );
}
