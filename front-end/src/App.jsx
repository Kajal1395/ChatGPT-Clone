import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material';
import SideBar from './components/Sidebar/SideBar';
import ChatWindow from './components/ChatWindow/ChatWindow';
import './App.css';

function App() {
  const mode = useSelector((state) => state.settings.mode)
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode])

  useEffect(() => { document.documentElement.setAttribute('data-theme', mode) }, [mode])
  return (
    <ThemeProvider theme={theme}>
      <div className="app">
        <SideBar />
        <ChatWindow />
      </div>
    </ThemeProvider>)
}

export default App
