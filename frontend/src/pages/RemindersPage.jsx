import React from 'react';
import { Alert, Grid, Stack } from '@mui/material';
import AlarmIcon from '@mui/icons-material/AlarmOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ReminderForm from '../components/ReminderForm';
import ReminderItem from '../components/ReminderItem';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import PageHeader from '../components/common/PageHeader';
import SectionCard from '../components/common/SectionCard';
import EmptyState from '../components/common/EmptyState';
import { createReminder } from '../api/reminders';
import useReminders from '../hooks/useReminders';
import useSubmitAction from '../hooks/useSubmitAction';

const RemindersPage = () => {
  const { items: reminders, loading, error, setError, reload } = useReminders();
  const create = useSubmitAction(createReminder, {
    fallbackError: 'Failed to set reminder. Please try again.',
    defaultSuccess: 'Reminder created successfully!',
    onDone: reload,
  });

  return (
    <>
      <PageHeader
        title="Gentle Reminders"
        subtitle="Set intentional pauses throughout your day to re-center, recharge, and maintain inner balance."
      />

      <Alert
        severity="info"
        icon={<InfoOutlinedIcon />}
        sx={{ mb: 4, backgroundColor: '#EEE6F9', color: 'secondary.dark', '& .MuiAlert-icon': { color: 'secondary.main' } }}
      >
        <strong>Account Saved Schedule:</strong> Reminders are saved to your account. Browser/push notification delivery is not yet available.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <ReminderForm
            onSubmit={create.submit}
            loading={create.loading}
            error={create.error}
            success={create.success}
            onClearStatus={create.clear}
          />
        </Grid>

        <Grid item xs={12} md={7}>
          <SectionCard title={`My Scheduled Reminders (${reminders.length})`} Icon={AlarmIcon} tone="peach">
            <AlertMessage severity="error" message={error} onClose={() => setError('')} />

            {loading ? (
              <LoadingSpinner message="Loading your reminders..." minHeight="250px" />
            ) : reminders.length === 0 ? (
              <EmptyState
                Icon={AlarmIcon}
                tone="peach"
                title="No reminders set yet."
                description="Use the form to schedule your first mindfulness break."
              />
            ) : (
              <Stack spacing={2}>
                {reminders.map((item) => (
                  <ReminderItem key={item.id} reminder={item} />
                ))}
              </Stack>
            )}
          </SectionCard>
        </Grid>
      </Grid>
    </>
  );
};

export default RemindersPage;
