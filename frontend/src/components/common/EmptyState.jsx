import React from 'react';
import { Box, Typography } from '@mui/material';
import IconBadge from './IconBadge';

const EmptyState = ({ Icon, title, description, action, tone = 'sage' }) => (
  <Box sx={{ textAlign: 'center', py: 5 }}>
    {Icon && (
      <IconBadge tone={tone} size={64} sx={{ mb: 1.5 }}>
        <Icon sx={{ fontSize: 32 }} />
      </IconBadge>
    )}
    <Typography variant="h6" component="p" gutterBottom>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ mb: action ? 2 : 0 }}>
        {description}
      </Typography>
    )}
    {action}
  </Box>
);

export default EmptyState;
