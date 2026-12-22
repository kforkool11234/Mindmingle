import React, { useState } from 'react';
import { Box, Button, FormControl, FormHelperText, Grid, InputLabel, MenuItem, Select, TextField, CircularProgress } from '@mui/material';
import AlarmAddIcon from '@mui/icons-material/AlarmAdd';
import AlertMessage from './AlertMessage';
import SectionCard from './common/SectionCard';
import { EXERCISE_OPTIONS, FREQUENCY_OPTIONS } from '../constants/reminders';

const ReminderForm = ({ onSubmit, loading = false, error = null, success = null, onClearStatus }) => {
  const [exercise, setExercise] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [time, setTime] = useState('08:00');
  const [formErrors, setFormErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!exercise) errors.exercise = 'Please select a mindfulness exercise';
    if (!frequency) errors.frequency = 'Please select a frequency';
    if (!time) errors.time = 'Please select a time';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const clearFieldError = (field) => {
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClearStatus) onClearStatus();
    if (!validate()) return;

    onSubmit({ exercise, frequency, time }, () => {
      setExercise('');
      setFrequency('Daily');
      setTime('08:00');
      setFormErrors({});
    });
  };

  return (
    <SectionCard
      title="Set a Wellness Reminder"
      subtitle="Schedule consistent mindfulness breaks to build a sustainable daily habit."
      Icon={AlarmAddIcon}
    >
      <AlertMessage severity="error" message={error} onClose={onClearStatus} />
      <AlertMessage severity="success" message={success} onClose={onClearStatus} />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2.5}>
          <Grid item xs={12}>
            <FormControl fullWidth error={Boolean(formErrors.exercise)}>
              <InputLabel id="exercise-select-label">Select Exercise *</InputLabel>
              <Select
                labelId="exercise-select-label"
                id="exercise-select"
                value={exercise}
                label="Select Exercise *"
                onChange={(e) => {
                  setExercise(e.target.value);
                  clearFieldError('exercise');
                }}
              >
                {EXERCISE_OPTIONS.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.exercise && <FormHelperText>{formErrors.exercise}</FormHelperText>}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={Boolean(formErrors.frequency)}>
              <InputLabel id="frequency-select-label">Frequency *</InputLabel>
              <Select
                labelId="frequency-select-label"
                id="frequency-select"
                value={frequency}
                label="Frequency *"
                onChange={(e) => {
                  setFrequency(e.target.value);
                  clearFieldError('frequency');
                }}
              >
                {FREQUENCY_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {formErrors.frequency && <FormHelperText>{formErrors.frequency}</FormHelperText>}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="reminder-time"
              label="Reminder Time *"
              type="time"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                clearFieldError('time');
              }}
              error={Boolean(formErrors.time)}
              helperText={formErrors.time || 'Preferred time of day'}
              InputLabelProps={{ shrink: true }}
              inputProps={{ step: 300, 'aria-label': 'Reminder Time' }}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AlarmAddIcon />}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {loading ? 'Scheduling...' : 'Set Reminder'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </SectionCard>
  );
};

export default ReminderForm;
