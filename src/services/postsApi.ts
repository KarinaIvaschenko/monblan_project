import { posts as allPosts, type Post } from '../data/posts';
import { toISOFromDisplay } from '../utils/formatDate';

export interface FetchPostsParams {
  page: number;
  pageSize?: number;
  dateFrom?: string | null;
  dateTo?: string | null;
}

export interface FetchPostsResult {
  items: Post[];
  hasMore: boolean;
}

const SIMULATED_DELAY = 400;

export function fetchPosts({
  page,
  pageSize = 9,
  dateFrom,
  dateTo,
}: FetchPostsParams): Promise<FetchPostsResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = allPosts;

      if (dateFrom) {
        filtered = filtered.filter((post) => toISOFromDisplay(post.uploadDate) >= dateFrom);
      }
      if (dateTo) {
        filtered = filtered.filter((post) => toISOFromDisplay(post.uploadDate) <= dateTo);
      }

      filtered = [...filtered].sort((a, b) =>
        toISOFromDisplay(a.uploadDate) < toISOFromDisplay(b.uploadDate) ? 1 : -1,
      );

      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const items = filtered.slice(start, end);

      resolve({
        items,
        hasMore: end < filtered.length,
      });
    }, SIMULATED_DELAY);
  });
}
