import { getReminders } from '../api/reminders';
import useApiResource from './useApiResource';

const select = (data) => data.reminders;

export default function useReminders() {
  return useApiResource(getReminders, select, 'Failed to load reminders.');
}
