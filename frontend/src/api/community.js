import axiosClient from './axiosClient';

export const getPosts = async ({ category, q } = {}) =>
  (await axiosClient.get('/community/posts', { params: { category, q } })).data;

export const createPost = async ({ body, category }) =>
  (await axiosClient.post('/community/posts', { body, category })).data;

export const toggleLike = async (id) =>
  (await axiosClient.post(`/community/posts/${id}/like`)).data;
