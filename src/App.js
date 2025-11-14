import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Header from './components/Header/Header';
import Drawer from './components/Drawer/Drawer';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import About from './pages/About';
import AuthPage from './pages/AuthPage';
import LabPage from './pages/LabPage';
import LabsPage from './pages/LabsPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <div className="App">
            <Header 
              onMenuClick={handleDrawerOpen} 
              darkMode={darkMode}
              onThemeToggle={toggleDarkMode}
            />
            <Drawer open={drawerOpen} onClose={handleDrawerClose} />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/labs" element={<LabsPage />} />
                <Route path="/lab/:labId" element={<LabPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;