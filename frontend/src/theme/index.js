import { createTheme } from '@mui/material/styles';
import { colors } from './palette';

const serif = "'Lora', Georgia, 'Times New Roman', serif";
const sans = "'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const heading = (fontSize, mobile) => ({
  fontFamily: serif,
  fontWeight: 600,
  fontSize,
  lineHeight: 1.25,
  color: colors.deepGreen,
  '@media (max-width:600px)': { fontSize: mobile },
});

const theme = createTheme({
  palette: {
    primary: { main: colors.green, light: colors.sage, dark: colors.deepGreen, contrastText: '#FFFFFF' },
    secondary: { main: '#8E6FBF', light: colors.lavender, dark: '#6B4E9C', contrastText: '#FFFFFF' },
    background: { default: colors.ivory, paper: '#FFFFFF' },
    text: { primary: '#243B2E', secondary: '#5E7366' },
    error: { main: '#D4675F' },
    success: { main: '#5E9A6B' },
    warning: { main: '#E0A25E' },
    info: { main: '#6F9BC4' },
    divider: colors.border,
  },
  typography: {
    fontFamily: sans,
    h1: heading('2.75rem', '2.1rem'),
    h2: heading('2.1rem', '1.7rem'),
    h3: heading('1.75rem', '1.45rem'),
    h4: heading('1.45rem', '1.25rem'),
    h5: { ...heading('1.2rem', '1.1rem'), fontWeight: 600 },
    h6: { ...heading('1.05rem', '1rem'), fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: colors.ivory } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          minHeight: 44,
          padding: '8px 24px',
          '&:focus-visible': { outline: `2px solid ${colors.green}`, outlineOffset: 2 },
        },
        containedPrimary: { '&:hover': { backgroundColor: colors.deepGreen } },
        outlinedPrimary: { borderColor: colors.sage, '&:hover': { borderColor: colors.green, backgroundColor: 'rgba(167,196,160,0.15)' } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 20 },
        elevation1: { boxShadow: '0 4px 18px rgba(47, 79, 62, 0.06)', border: `1px solid ${colors.border}` },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 20, boxShadow: '0 4px 18px rgba(47, 79, 62, 0.06)', border: `1px solid ${colors.border}` },
      },
    },
    MuiTextField: { defaultProps: { variant: 'outlined' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
          '& fieldset': { borderColor: 'rgba(47, 79, 62, 0.18)' },
          '&:hover fieldset': { borderColor: colors.sage },
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 999, fontWeight: 600 } },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 14 } },
    },
  },
});

export default theme;
