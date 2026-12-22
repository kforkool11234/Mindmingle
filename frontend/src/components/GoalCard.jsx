import React from 'react';
import { Box, Chip, IconButton, LinearProgress, Tooltip, Typography, Button } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import AddIcon from '@mui/icons-material/Add';
import IconBadge from './common/IconBadge';

const GoalCard = ({ goal, busy, onProgress, onDelete }) => {
  const percent = Math.min(100, Math.round((goal.progress / goal.target) * 100));
  return (
    <Box sx={{ p: 2.5, borderRadius: '16px', backgroundColor: 'background.default' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <IconBadge tone={goal.completed ? 'sage' : 'lavender'} size={44}>
          <TrackChangesIcon />
        </IconBadge>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }} noWrap>
            {goal.title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {goal.progress} / {goal.target}
          </Typography>
        </Box>
        {goal.completed && <Chip label="Completed" size="small" color="success" />}
        <Tooltip title="Delete goal">
          <IconButton aria-label={`delete goal ${goal.title}`} onClick={() => onDelete(goal.id)} disabled={busy}>
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percent}
        aria-label={`${goal.title} progress`}
        sx={{ my: 2, height: 10, borderRadius: 5, backgroundColor: '#E6EFE2', '& .MuiLinearProgress-bar': { borderRadius: 5 } }}
      />
      <Button
        size="small"
        variant="outlined"
        startIcon={<AddIcon />}
        disabled={busy || goal.completed}
        onClick={() => onProgress(goal.id)}
      >
        Log progress
      </Button>
    </Box>
  );
};

export default GoalCard;
