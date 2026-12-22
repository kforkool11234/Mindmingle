import React from 'react';
import { Button, Grid, Typography } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import useExercises from '../hooks/useExercises';
import ExerciseCard from '../components/ExerciseCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import PageHeader from '../components/common/PageHeader';

const CARD_TONES = ['sage', 'lavender', 'peach'];

const ExercisesPage = () => {
  const { items: exercises, loading, error, setError, reload } = useExercises();

  return (
    <>
      <PageHeader
        title="Mindful Exercises"
        subtitle="Small steps. Big difference. Evidence-based practices to calm your nervous system and refocus your mind."
        action={
          <Button variant="outlined" color="primary" startIcon={<RefreshIcon />} onClick={reload} disabled={loading} sx={{ flexShrink: 0 }}>
            Refresh
          </Button>
        }
      />

      <AlertMessage severity="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingSpinner message="Loading mindfulness exercises..." minHeight="300px" />
      ) : exercises.length === 0 && !error ? (
        <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', py: 8 }}>
          No exercises currently available. Please check back later.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {exercises.map((exercise, i) => (
            <Grid item xs={12} sm={6} md={4} key={exercise.id}>
              <ExerciseCard exercise={exercise} tone={CARD_TONES[i % CARD_TONES.length]} />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default ExercisesPage;
