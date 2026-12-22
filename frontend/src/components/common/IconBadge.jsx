import React from 'react';
import { Box } from '@mui/material';
import { tones } from '../../theme/palette';

const IconBadge = ({ children, tone = 'sage', size = 44, round = true, sx }) => (
  <Box
    sx={{
      width: size,
      height: size,
      flexShrink: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: round ? '50%' : '12px',
      backgroundColor: tones[tone].bg,
      color: tones[tone].fg,
      ...sx,
    }}
  >
    {children}
  </Box>
);

export default IconBadge;
