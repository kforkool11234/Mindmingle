import { getPosts } from '../api/community';
import useApiResource from './useApiResource';

const select = (data) => data.posts;

export default function useCommunityPosts(filters) {
  return useApiResource(getPosts, select, 'Failed to load community posts.', filters);
}
