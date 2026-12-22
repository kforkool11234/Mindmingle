import React, { useState } from 'react';
import { Box, Button, Grid, TextField, Typography, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AlertMessage from './AlertMessage';
import SectionCard from './common/SectionCard';
import { MOODS } from '../constants/moods';

const MoodSelector = ({ onSubmit, loading = false, error = null, success = null, onClearStatus }) => {
  const [selectedMood, setSelectedMood] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setValidationError('');
    if (onClearStatus) onClearStatus();
  };

  const handleNotesChange = (e) => {
    if (e.target.value.length <= 500) setNotes(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      setValidationError('Please select how you are feeling today.');
      return;
    }
    setValidationError('');
    onSubmit({ mood: selectedMood, notes: notes.trim() }, () => {
      setSelectedMood('');
      setNotes('');
    });
  };

  return (
    <SectionCard title="How are you feeling right now?" subtitle="Select a mood that best reflects your current emotional state.">
      <AlertMessage
        severity="error"
        message={validationError || error}
        onClose={validationError ? () => setValidationError('') : onClearStatus}
      />
      <AlertMessage severity="success" message={success} onClose={onClearStatus} />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Grid container spacing={1.5} sx={{ mb: 3 }}>
          {MOODS.map((item) => {
            const isSelected = selectedMood === item.label;
            return (
              <Grid item xs={6} sm={3} key={item.label}>
                <Button
                  fullWidth
                  type="button"
                  onClick={() => handleMoodSelect(item.label)}
                  aria-pressed={isSelected}
                  sx={{
                    flexDirection: 'column',
                    p: 1.5,
                    minHeight: 84,
                    borderRadius: '16px',
                    border: '2px solid',
                    borderColor: isSelected ? item.border : 'transparent',
                    backgroundColor: item.bg,
                    color: 'text.primary',
                    transform: isSelected ? 'scale(1.04)' : 'none',
                    boxShadow: isSelected ? '0 6px 16px rgba(47,79,62,0.15)' : 'none',
                    transition: 'all .2s ease',
                    '&:hover': { backgroundColor: item.bg, borderColor: item.border },
                  }}
                >
                  <Typography component="span" sx={{ fontSize: '1.8rem', lineHeight: 1, mb: 0.5 }} role="img" aria-label={item.label}>
                    {item.emoji}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ fontWeight: isSelected ? 800 : 600 }}>
                    {item.label}
                  </Typography>
                </Button>
              </Grid>
            );
          })}
        </Grid>

        <TextField
          fullWidth
          multiline
          rows={3}
          id="mood-notes"
          label="Notes or Reflections (Optional)"
          placeholder="What prompted this feeling? Anything you want to remember..."
          value={notes}
          onChange={handleNotesChange}
          helperText={`${notes.length}/500 characters`}
          inputProps={{ maxLength: 500, 'aria-label': 'Notes or Reflections' }}
          sx={{ mb: 2.5 }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          {loading ? 'Recording Mood...' : 'Record Mood'}
        </Button>
      </Box>
    </SectionCard>
  );
};

export default MoodSelector;
