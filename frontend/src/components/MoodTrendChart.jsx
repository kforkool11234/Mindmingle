import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { MOOD_EMOJIS, MOOD_SCORES, DEFAULT_MOOD_SCORE } from '../constants/moods';
import { formatShortDate, formatTime } from '../utils/format';
import { colors } from '../theme/palette';

const Y_LABELS = { 5: 'Excited', 4: 'Happy', 3: 'Calm', 2: 'Neutral', 1: 'Low' };

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0].payload;
  return (
    <Paper elevation={3} sx={{ p: 1.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
        <span>{MOOD_EMOJIS[data.mood] || '✨'}</span>
        <span>{data.mood}</span>
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        {data.fullDate}
      </Typography>
      {data.notes && (
        <Typography variant="body2" sx={{ mt: 0.5, fontStyle: 'italic', fontSize: '0.8rem' }}>
          "{data.notes}"
        </Typography>
      )}
    </Paper>
  );
};

// `entries` arrive newest-first; the chart plots oldest-first.
const MoodTrendChart = ({ entries }) => {
  const data = [...entries].reverse().map((item) => ({
    id: item.id,
    date: formatShortDate(item.date),
    fullDate: `${formatShortDate(item.date)} at ${formatTime(item.date)}`,
    mood: item.mood,
    notes: item.notes,
    score: MOOD_SCORES[item.mood] || DEFAULT_MOOD_SCORE,
  }));

  return (
    <Box className="chart-scroll-container" sx={{ width: '100%', minHeight: 260, pt: 1 }}>
      <Box sx={{ minWidth: { xs: 320, sm: '100%' }, height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6E2D6" />
            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#5E7366' }} stroke="#CFCBBD" />
            <YAxis
              domain={[0.5, 5.5]}
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(val) => Y_LABELS[val] || ''}
              tick={{ fontSize: 11, fill: '#5E7366' }}
              stroke="#CFCBBD"
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="score"
              stroke={colors.green}
              strokeWidth={3}
              dot={{ fill: colors.deepGreen, r: 5 }}
              activeDot={{ r: 7, fill: '#8E6FBF' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default MoodTrendChart;
