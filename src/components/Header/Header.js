import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Switch,
  useMediaQuery,
  useTheme,
  Button,
  Box,
  Menu,
  MenuItem,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLoginState } from '../../hooks/useLoginState';
import './Header.css';

const Header = ({ onMenuClick, darkMode, onThemeToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { isLoggedIn, user, logout } = useLoginState();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    handleProfileMenuClose();
    // Здесь можно добавить переход на страницу профиля
    console.log('Переход в профиль пользователя:', user);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    logout();
    navigate('/');
  };

  const handleLogin = () => {
    navigate('/auth');
  };

  return (
    <AppBar position="fixed" className="header">
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          MyApp
        </Typography>

        {!isMobile && (
          <Box className="nav-links">
            <Button
              color="inherit"
              className={location.pathname === '/' ? 'active' : ''}
              onClick={() => navigate('/')}
            >
              Главная
            </Button>
            <Button
              color="inherit"
              className={location.pathname === '/about' ? 'active' : ''}
              onClick={() => navigate('/about')}
            >
              О проекте
            </Button>
            <Button
              color="inherit"
              className={location.pathname === '/labs' ? 'active' : ''}
              onClick={() => navigate('/labs')}
            >
              Лабораторные
            </Button>
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box className="theme-switch">
            <Switch checked={darkMode} onChange={onThemeToggle} />
          </Box>

          {isLoggedIn ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton 
                color="inherit" 
                onClick={handleProfileMenuOpen}
                aria-label="профиль пользователя"
              >
                <AccountCircle />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
              >
                <MenuItem onClick={handleProfileClick}>
                  Профиль: {user?.name || 'Пользователь'}
                </MenuItem>
                <MenuItem onClick={handleLogout}>Выйти</MenuItem>
              </Menu>
            </Box>
          ) : (
            <Box>
              <Button color="inherit" onClick={handleLogin}>
                Войти
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;