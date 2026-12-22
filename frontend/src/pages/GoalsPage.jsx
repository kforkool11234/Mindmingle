import React, { useState } from 'react';
import { Grid, Stack } from '@mui/material';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import EmojiEventsIcon from '@mui/icons-material/EmojiEventsOutlined';
import { createGoal, incrementGoalProgress, deleteGoal } from '../api/goals';
import { useGoals, useAchievements } from '../hooks/useGoals';
import useSubmitAction from '../hooks/useSubmitAction';
import { getErrorMessage } from '../utils/errors';
import GoalForm from '../components/GoalForm';
import GoalCard from '../components/GoalCard';
import AchievementList from '../components/AchievementList';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import PageHeader from '../components/common/PageHeader';
import SectionCard from '../components/common/SectionCard';
import EmptyState from '../components/common/EmptyState';

const GoalsPage = () => {
  const goals = useGoals();
  const achievements = useAchievements();
  const [busy, setBusy] = useState(false);

  const refresh = () => Promise.all([goals.reload(), achievements.reload()]);

  const create = useSubmitAction(createGoal, {
    fallbackError: 'Failed to create goal. Please try again.',
    onDone: refresh,
  });

  const runAction = async (action, id) => {
    setBusy(true);
    try {
      await action(id);
      await refresh();
    } catch (err) {
      goals.setError(getErrorMessage(err, 'Something went wrong. Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader title="Your Goals" subtitle="Set goals, stay motivated, and celebrate progress." />

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <GoalForm onSubmit={create.submit} loading={create.loading} error={create.error} onClearStatus={create.clear} />
        </Grid>

        <Grid item xs={12} md={7}>
          <SectionCard title={`Active Goals (${goals.items.length})`} Icon={TrackChangesIcon}>
            <AlertMessage severity="error" message={goals.error} onClose={() => goals.setError('')} />
            {goals.loading && goals.items.length === 0 ? (
              <LoadingSpinner message="Loading your goals..." minHeight="200px" />
            ) : goals.items.length === 0 ? (
              <EmptyState Icon={TrackChangesIcon} title="No goals yet." description="Add your first goal to start tracking progress." />
            ) : (
              <Stack spacing={2}>
                {goals.items.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    busy={busy}
                    onProgress={(id) => runAction(incrementGoalProgress, id)}
                    onDelete={(id) => runAction(deleteGoal, id)}
                  />
                ))}
              </Stack>
            )}
          </SectionCard>
        </Grid>

        <Grid item xs={12}>
          <SectionCard title="Your Achievements" Icon={EmojiEventsIcon} tone="peach" sx={{ height: 'auto' }}>
            <AlertMessage severity="error" message={achievements.error} onClose={() => achievements.setError('')} />
            {achievements.loading && achievements.items.length === 0 ? <LoadingSpinner minHeight="100px" message="" /> : <AchievementList achievements={achievements.items} />}
          </SectionCard>
        </Grid>
      </Grid>
    </>
  );
};

export default GoalsPage;
