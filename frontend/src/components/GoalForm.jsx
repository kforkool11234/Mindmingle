import React, { useState } from 'react';
import { Box, Button, CircularProgress, TextField } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AlertMessage from './AlertMessage';
import SectionCard from './common/SectionCard';

const GoalForm = ({ onSubmit, loading, error, onClearStatus }) => {
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('5');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClearStatus) onClearStatus();
    const errs = {};
    if (!title.trim()) errs.title = 'Goal title is required';
    const n = Number(target);
    if (!Number.isInteger(n) || n < 1 || n > 1000) errs.target = 'Enter a whole number from 1 to 1000';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    onSubmit({ title: title.trim(), target: n }, () => {
      setTitle('');
      setTarget('5');
    });
  };

  return (
    <SectionCard title="Add New Goal" subtitle="Small, measurable goals keep you motivated.">
      <AlertMessage severity="error" message={error} onClose={onClearStatus} />
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2 }}>
        <TextField
          label="Goal"
          placeholder="e.g. Complete 5 meditation sessions"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={Boolean(errors.title)}
          helperText={errors.title}
          inputProps={{ maxLength: 100 }}
          fullWidth
        />
        <TextField
          label="Target (times)"
          type="number"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          error={Boolean(errors.target)}
          helperText={errors.target}
          inputProps={{ min: 1, max: 1000 }}
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AddIcon />}
          sx={{ justifySelf: 'start' }}
        >
          Add Goal
        </Button>
      </Box>
    </SectionCard>
  );
};

export default GoalForm;
