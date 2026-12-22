import axiosClient from './axiosClient';

export const getGoals = async () => (await axiosClient.get('/goals')).data;

export const createGoal = async ({ title, target }) =>
  (await axiosClient.post('/goals', { title, target })).data;

export const incrementGoalProgress = async (id) =>
  (await axiosClient.post(`/goals/${id}/progress`)).data;

export const deleteGoal = async (id) => (await axiosClient.delete(`/goals/${id}`)).data;

export const getAchievements = async () => (await axiosClient.get('/achievements')).data;
