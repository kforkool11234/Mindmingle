import { getMoodHistory } from '../api/mood';
import useApiResource from './useApiResource';

const select = (data) => data.entries;

export default function useMoodHistory() {
  return useApiResource(getMoodHistory, select, 'Failed to load mood history.');
}
