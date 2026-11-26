import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import SideBar from './components/SideBar';
import ChatWindow from './components/ChatWindow';

function App() {
  const mode = useSelector((state) => state.settings.mode)
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <SideBar />
        <ChatWindow />
      </Box>
    </ThemeProvider>)
}

export default App
