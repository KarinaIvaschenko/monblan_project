import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header/Header';
import { PostList, type ViewMode } from './components/PostList/PostList';
import { ViewToggle } from './components/ViewToggle/ViewToggle';
import { LoadMoreButton } from './components/LoadMoreButton/LoadMoreButton';
import { fetchPosts } from './services/postsApi';
import type { Post } from './data/posts';
import './App.scss';

const PAGE_SIZE = 9;

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('rows');
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState<string | null>(null);
  const [dateTo, setDateTo] = useState<string | null>(null);

  const handleChangeFrom = useCallback((date: string | null) => {
    setLoading(true);
    setDateFrom(date);
  }, []);

  const handleChangeTo = useCallback((date: string | null) => {
    setLoading(true);
    setDateTo(date);
  }, []);

  useEffect(() => {
    let ignore = false;

    fetchPosts({ page: 1, pageSize: PAGE_SIZE, dateFrom, dateTo }).then((result) => {
      if (ignore) return;
      setPosts(result.items);
      setHasMore(result.hasMore);
      setPage(1);
      setLoading(false);
    });

    return () => {
      ignore = true;
    };
  }, [dateFrom, dateTo]);

  const handleLoadMore = useCallback(() => {
    const nextPage = page + 1;
    setLoading(true);
    fetchPosts({ page: nextPage, pageSize: PAGE_SIZE, dateFrom, dateTo }).then((result) => {
      setPosts((prev) => [...prev, ...result.items]);
      setHasMore(result.hasMore);
      setPage(nextPage);
      setLoading(false);
    });
  }, [page, dateFrom, dateTo]);

  return (
    <div className="app">
      <Header
        dateFrom={dateFrom}
        dateTo={dateTo}
        onChangeFrom={handleChangeFrom}
        onChangeTo={handleChangeTo}
      />

      <main className="app__main container">
        <div className="app__toolbar">
          <ViewToggle viewMode={viewMode} onChange={setViewMode} />
        </div>

        <PostList posts={posts} viewMode={viewMode} />

        {hasMore && <LoadMoreButton onClick={handleLoadMore} loading={loading} />}
      </main>

      <img className="app__wave-bottom" src="/images/main/wave-bottom.png" alt="" aria-hidden="true" />
    </div>
  );
}

export default App;
