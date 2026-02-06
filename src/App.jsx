import {
  Container,
  Box,
  Typography,
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import YouTubePlayer from './Components/YouTubePlayer';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FF0000',
    },
    background: {
      default: '#1a1d29',
      paper: '#23262f',
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0a0a0',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh', 
        bgcolor: 'background.default', 
        py: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Container maxWidth="xl" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
              YouTube IFrame Player API <span style={{ color: '#FF0000' }}>POC</span>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Interactive proof of concept demonstrating YouTube IFrame Player API controls with dynamic event logging and export functionality.
            </Typography>
          </Box>

          <YouTubePlayer />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
