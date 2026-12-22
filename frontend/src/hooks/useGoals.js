import { getGoals, getAchievements } from '../api/goals';
import useApiResource from './useApiResource';

const selectGoals = (data) => data.goals;
const selectAchievements = (data) => data.achievements;

export const useGoals = () => useApiResource(getGoals, selectGoals, 'Failed to load goals.');

export const useAchievements = () =>
  useApiResource(getAchievements, selectAchievements, 'Failed to load achievements.');
