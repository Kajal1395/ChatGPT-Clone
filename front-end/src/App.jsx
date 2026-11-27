import { useEffect, useMemo } from "react";
import { useSelector } from "react-redux";
import { ThemeProvider, createTheme } from "@mui/material";
import SideBar from "./components/Sidebar/SideBar";
import ChatWindow from "./components/ChatWindow/ChatWindow";
import AuthPage from "./components/Auth/AuthPage";
import "./App.css";

function App() {
  const mode = useSelector((state) => state.settings.mode);
  const token = useSelector((state) => state.auth.token);
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);
  return (
    <ThemeProvider theme={theme}>
      {token ? (
        <div className="app">
          <SideBar />
          <ChatWindow />
        </div>
      ) : (
        <AuthPage />
      )}
    </ThemeProvider>
  );
}

export default App;
