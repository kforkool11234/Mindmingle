import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RepeatIcon from '@mui/icons-material/Repeat';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovementOutlined';
import IconBadge from './common/IconBadge';

const Meta = ({ Icon, children }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
    <Icon sx={{ fontSize: 16, color: 'text.secondary' }} />
    <Typography variant="caption" color="text.secondary">
      {children}
    </Typography>
  </Box>
);

const ReminderItem = ({ reminder }) => (
  <Box
    sx={{
      p: 2,
      borderRadius: '16px',
      backgroundColor: 'background.default',
      display: 'flex',
      flexDirection: { xs: 'column', sm: 'row' },
      alignItems: { xs: 'flex-start', sm: 'center' },
      justifyContent: 'space-between',
      gap: 1.5,
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <IconBadge tone="sage" size={40} round={false}>
        <SelfImprovementIcon />
      </IconBadge>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {reminder.exercise}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5, mt: 0.25, flexWrap: 'wrap' }}>
          <Meta Icon={RepeatIcon}>{reminder.frequency}</Meta>
          <Meta Icon={AccessTimeIcon}>{reminder.time}</Meta>
        </Box>
      </Box>
    </Box>
    <Chip
      label={`${reminder.time} • ${reminder.frequency}`}
      variant="outlined"
      color="primary"
      size="small"
      sx={{ alignSelf: { xs: 'flex-end', sm: 'center' } }}
    />
  </Box>
);

export default ReminderItem;
