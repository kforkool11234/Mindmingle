import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import IconBadge from './IconBadge';

// Rounded white surface with an optional titled header.
const SectionCard = ({ title, subtitle, Icon, tone = 'sage', action, children, sx }) => (
  <Paper elevation={1} sx={{ p: { xs: 2.5, sm: 3.5 }, height: '100%', ...sx }}>
    {(title || action) && (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {Icon && (
            <IconBadge tone={tone} size={40}>
              <Icon fontSize="small" />
            </IconBadge>
          )}
          <Box>
            <Typography variant="h5" component="h2">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
        {action}
      </Box>
    )}
    {children}
  </Paper>
);

export default SectionCard;
