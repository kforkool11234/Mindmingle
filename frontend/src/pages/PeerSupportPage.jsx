import React from 'react';
import { Box, Grid, Typography, Alert, Stack } from '@mui/material';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalkOutlined';
import LockIcon from '@mui/icons-material/LockOutlined';
import PeerSupportForm from '../components/PeerSupportForm';
import PageHeader from '../components/common/PageHeader';
import SectionCard from '../components/common/SectionCard';
import { connectPeerSupport } from '../api/peerSupport';
import useSubmitAction from '../hooks/useSubmitAction';

const ANONYMITY_STEPS = [
  <>When you initiate a connection, our system assigns you a completely randomized pseudonym (e.g., <em>AnonymousUser_a1b2c3</em>).</>,
  'Your real name, email, and identity are never revealed to peer supporters or other community members.',
  'Chat sessions are private and focused exclusively on empathetic listening and validation.',
];

const CRISIS_RESOURCES = [
  { name: 'Suicide & Crisis Lifeline', detail: <>Call or Text: <strong>988</strong> (Available 24/7)</> },
  { name: 'Crisis Text Line', detail: <>Text <strong>HOME</strong> to <strong>741741</strong></> },
  { name: 'International Emergency', detail: <>Visit <strong>findahelpline.com</strong> for country-specific hotlines.</> },
];

const PeerSupportPage = () => {
  const connect = useSubmitAction(connectPeerSupport, {
    fallbackError: 'Failed to connect with peer support. Please try again.',
  });

  return (
    <>
      <Alert
        severity="error"
        icon={<ReportProblemOutlinedIcon sx={{ fontSize: 24 }} />}
        sx={{ mb: 4, '& .MuiAlert-message': { width: '100%' } }}
      >
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
          Medical & Crisis Disclaimer
        </Typography>
        <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
          Peer support is not a substitute for professional mental health care. If you are in crisis, experiencing thoughts of self-harm, or facing a psychological emergency, please immediately call or text emergency medical services (988 in the US/Canada, 112 in Europe, or your local emergency number).
        </Typography>
      </Alert>

      <PageHeader
        title="Peer Support Community"
        subtitle="Share, support, and grow — anonymously. A safe haven for shared strength and mutual encouragement."
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <PeerSupportForm
            onSubmit={connect.submit}
            loading={connect.loading}
            error={connect.error}
            connectionResult={connect.result}
            onClearStatus={connect.clear}
          />
        </Grid>

        <Grid item xs={12} md={5}>
          <Stack spacing={3}>
            <SectionCard title="How Anonymous Matching Works" Icon={LockIcon} tone="lavender" sx={{ height: 'auto' }}>
              <Stack spacing={1.5}>
                {ANONYMITY_STEPS.map((step, i) => (
                  <Typography key={i} variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {i + 1}. {step}
                  </Typography>
                ))}
              </Stack>
            </SectionCard>

            <SectionCard title="24/7 Professional Resources" Icon={PhoneInTalkIcon} sx={{ height: 'auto' }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Trained counselors are available around the clock at no charge:
              </Typography>
              <Stack spacing={1.5}>
                {CRISIS_RESOURCES.map(({ name, detail }) => (
                  <Box key={name} sx={{ p: 1.5, backgroundColor: 'background.default', borderRadius: '12px' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {detail}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </SectionCard>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
};

export default PeerSupportPage;
