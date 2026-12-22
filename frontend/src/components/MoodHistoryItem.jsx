import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import { MOODS, MOOD_EMOJIS } from '../constants/moods';
import { formatDateTime } from '../utils/format';

// One mood check-in row, shared by the dashboard and the mood page.
const MoodHistoryItem = ({ entry }) => {
  const meta = MOODS.find((m) => m.label === entry.mood);
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: '16px',
        backgroundColor: 'background.default',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
        <Typography sx={{ fontSize: '1.75rem', lineHeight: 1 }} role="img" aria-label={entry.mood}>
          {MOOD_EMOJIS[entry.mood] || '✨'}
        </Typography>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {entry.mood}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              • {formatDateTime(entry.date)}
            </Typography>
          </Box>
          {entry.notes && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.5 }}>
              "{entry.notes}"
            </Typography>
          )}
        </Box>
      </Box>
      <Chip
        label={entry.mood}
        size="small"
        sx={{ backgroundColor: meta?.bg, border: `1px solid ${meta?.border || 'transparent'}`, flexShrink: 0 }}
      />
    </Box>
  );
};

export default MoodHistoryItem;
