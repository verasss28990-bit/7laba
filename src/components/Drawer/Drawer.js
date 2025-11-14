import React from 'react';
import {
  Drawer as MuiDrawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import SchoolIcon from '@mui/icons-material/School';
import ListIcon from '@mui/icons-material/List';
import { useNavigate } from 'react-router-dom';
import './Drawer.css';

const Drawer = ({ open, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { text: 'Главная', icon: <HomeIcon />, path: '/' },
    { text: 'О проекте', icon: <InfoIcon />, path: '/about' },
    { text: 'Все лабораторные', icon: <ListIcon />, path: '/labs' },
  ];

  const labs = [
    { text: 'Лабораторная работа 1', id: 1 },
    { text: 'Лабораторная работа 2', id: 2 },
    { text: 'Лабораторная работа 3', id: 3 },
    { text: 'Лабораторная работа 4', id: 4 },
    { text: 'Лабораторная работа 5', id: 5 },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  const handleLabClick = (labId) => {
    navigate(`/lab/${labId}`);
    onClose();
  };

  return (
    <MuiDrawer 
      anchor="left" 
      open={open} 
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 320,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItem 
              button 
              key={item.text}
              onClick={() => handleNavigation(item.path)}
              className="menu-item"
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
        
        <Divider />
        
        <List>
          <ListItem>
            <ListItemIcon>
              <SchoolIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Лабораторные работы" 
              primaryTypographyProps={{ fontWeight: 'bold' }}
            />
          </ListItem>
          {labs.map((lab) => (
            <ListItem 
              button 
              key={lab.id}
              className="lab-item"
              onClick={() => handleLabClick(lab.id)}
              sx={{ pl: 4 }}
            >
              <ListItemText primary={lab.text} />
            </ListItem>
          ))}
        </List>
      </Box>
    </MuiDrawer>
  );
};

export default Drawer;