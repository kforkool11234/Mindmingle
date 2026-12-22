import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Alert, CircularProgress, Chip } from '@mui/material';
import PeopleAltIcon from '@mui/icons-material/PeopleAltOutlined';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AlertMessage from './AlertMessage';
import SectionCard from './common/SectionCard';

const PeerSupportForm = ({ onSubmit, loading = false, error = null, connectionResult = null, onClearStatus }) => {
  const [message, setMessage] = useState('');

  const handleMessageChange = (e) => {
    if (e.target.value.length <= 500) setMessage(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onClearStatus) onClearStatus();
    onSubmit({ message: message.trim() }, () => setMessage(''));
  };

  return (
    <SectionCard
      title="Connect with a Peer Supporter"
      subtitle="Safe, respectful, and 100% anonymous listening space."
      Icon={PeopleAltIcon}
      tone="lavender"
    >
      <Alert severity="warning" icon={<SecurityIcon />} sx={{ mb: 3, backgroundColor: '#FBEBDF', '& .MuiAlert-message': { fontSize: '0.9rem' } }}>
        <strong>Privacy & Safety Notice:</strong> Your identity is strictly anonymous. Never share personal information, phone numbers, addresses, or passwords in chat.
      </Alert>

      <AlertMessage severity="error" message={error} onClose={onClearStatus} />

      {connectionResult ? (
        <Box sx={{ p: 3, mb: 3, borderRadius: '16px', backgroundColor: '#E6EFE2', border: '2px solid', borderColor: 'primary.light' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <CheckCircleIcon sx={{ color: 'success.main', mr: 1, fontSize: 28 }} />
            <Typography variant="h6" component="p" sx={{ color: 'primary.dark' }}>
              Connection Initiated!
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ mb: 2 }}>
            You are now connected as{' '}
            <Chip label={connectionResult.anonymousAlias} color="primary" sx={{ fontWeight: 700 }} />
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
            Status: <strong>{connectionResult.status || 'pending'}</strong>. An anonymous peer partner will respond shortly. Please keep this session open or check back later.
          </Typography>
          <Button variant="outlined" color="primary" onClick={onClearStatus} size="small">
            Start New Connection Request
          </Button>
        </Box>
      ) : (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
            What is on your mind? (Optional introduction)
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            id="peer-message"
            placeholder="Share what kind of support or listening ear you are looking for today..."
            value={message}
            onChange={handleMessageChange}
            helperText={`${message.length}/500 characters • Completely anonymous`}
            sx={{ mb: 2.5 }}
            inputProps={{ maxLength: 500, 'aria-label': 'Peer Support Message' }}
          />
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: 'center' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PeopleAltIcon />}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {loading ? 'Connecting...' : 'Connect Anonymously'}
            </Button>
            <Typography variant="caption" color="text.secondary">
              A random alias will be automatically generated to protect your identity.
            </Typography>
          </Box>
        </Box>
      )}

      <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5 }}>
          <strong>Community Guidelines & Reporting:</strong> All interactions are peer-based. Harassment, hateful speech, or inappropriate requests will result in account suspension. If someone makes you feel unsafe, you can end the session and report the interaction immediately.
        </Typography>
      </Box>
    </SectionCard>
  );
};

export default PeerSupportForm;
