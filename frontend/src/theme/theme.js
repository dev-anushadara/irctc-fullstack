import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#08246c',
      light: '#2f54eb',
      dark: '#051b4f',
      contrastText: '#fff',
    },
    secondary: {
      main: '#fb7e15',
      light: '#ffa726',
      dark: '#e65100',
      contrastText: '#fff',
    },
    warning: {
      main: '#fb7e15',
    },
    success: {
      main: '#27ae60',
    },
    error: {
      main: '#e74c3c',
    },
    background: {
      default: '#e8eaf6',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a2e',
      secondary: '#555',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '8px 20px',
          fontSize: '0.9rem',
          boxShadow: 'none',
        },
        containedPrimary: {
          backgroundColor: '#08246c',
          '&:hover': {
            backgroundColor: '#0a2d8a',
          },
        },
        containedSecondary: {
          backgroundColor: '#fb7e15',
          '&:hover': {
            backgroundColor: '#e06d05',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 4,
            backgroundColor: '#fff',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

export default theme;
