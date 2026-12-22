import { getExercises } from '../api/exercises';
import useApiResource from './useApiResource';

const select = (data) => data.exercises;

export default function useExercises() {
  return useApiResource(getExercises, select, 'Failed to load mindfulness exercises. Please try again.');
}
