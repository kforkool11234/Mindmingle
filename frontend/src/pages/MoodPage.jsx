import React from 'react';
import { Box, Divider, Grid, Stack, Typography } from '@mui/material';
import MoodIcon from '@mui/icons-material/MoodOutlined';
import TimelineIcon from '@mui/icons-material/Timeline';
import HistoryIcon from '@mui/icons-material/History';
import { recordMood } from '../api/mood';
import useMoodHistory from '../hooks/useMoodHistory';
import useSubmitAction from '../hooks/useSubmitAction';
import MoodSelector from '../components/MoodSelector';
import MoodTrendChart from '../components/MoodTrendChart';
import MoodHistoryItem from '../components/MoodHistoryItem';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import PageHeader from '../components/common/PageHeader';
import SectionCard from '../components/common/SectionCard';
import EmptyState from '../components/common/EmptyState';

const MoodPage = () => {
  const { items: entries, loading, error, setError, reload } = useMoodHistory();
  const record = useSubmitAction(recordMood, {
    fallbackError: 'Failed to record mood. Please try again.',
    defaultSuccess: 'Mood recorded successfully!',
    onDone: reload,
  });

  return (
    <>
      <PageHeader
        title="Mood Tracker"
        subtitle="Check in with yourself. Track your mood over time and discover wellness trends."
      />

      <Grid container spacing={3}>
        <Grid item xs={12} lg={5}>
          <MoodSelector
            onSubmit={record.submit}
            loading={record.loading}
            error={record.error}
            success={record.success}
            onClearStatus={record.clear}
          />
        </Grid>

        <Grid item xs={12} lg={7}>
          <SectionCard title="Mood Trends Over Time" Icon={TimelineIcon} tone="lavender">
            <AlertMessage severity="error" message={error} onClose={() => setError('')} />

            {loading ? (
              <LoadingSpinner message="Loading mood history..." minHeight="250px" />
            ) : entries.length === 0 ? (
              <EmptyState
                Icon={MoodIcon}
                title="No mood entries logged yet."
                description="Pick a mood to start viewing your emotional timeline."
              />
            ) : (
              <>
                <Box sx={{ mb: 3 }}>
                  <MoodTrendChart entries={entries} />
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <HistoryIcon sx={{ color: 'text.secondary', mr: 1, fontSize: 20 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Logged Reflections ({entries.length})
                  </Typography>
                </Box>
                <Stack spacing={1.5} sx={{ maxHeight: 380, overflowY: 'auto', pr: 0.5 }}>
                  {entries.map((entry) => (
                    <MoodHistoryItem key={entry.id} entry={entry} />
                  ))}
                </Stack>
              </>
            )}
          </SectionCard>
        </Grid>
      </Grid>
    </>
  );
};

export default MoodPage;
