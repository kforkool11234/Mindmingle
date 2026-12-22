import React, { useState } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

// Password input with a show/hide toggle. `toggleLabel` is the toggle's aria-label.
const PasswordField = ({ label, toggleLabel = 'toggle password visibility', ...props }) => {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      margin="normal"
      required
      fullWidth
      label={label}
      type={visible ? 'text' : 'password'}
      inputProps={{ 'aria-label': label }}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton aria-label={toggleLabel} onClick={() => setVisible((v) => !v)} edge="end">
              {visible ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
      {...props}
    />
  );
};

export default PasswordField;
