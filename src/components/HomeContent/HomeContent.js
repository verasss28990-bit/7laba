import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useLoginState } from '../../hooks/useLoginState';
import './HomeContent.css';

const HomeContent = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useLoginState();

  const features = [
    {
      title: 'Аутентификация',
      description: 'Безопасный вход и регистрация пользователей',
      icon: '🔐'
    },
    {
      title: 'Профиль пользователя',
      description: 'Настройка персональной информации',
      icon: '👤'
    },
    {
      title: 'Система отзывов',
      description: 'Публикация и просмотр отзывов',
      icon: '⭐'
    },
    {
      title: 'Лабораторные работы',
      description: 'Доступ к учебным материалам и заданиям',
      icon: '📚'
    },
    {
      title: 'Адаптивный дизайн',
      description: 'Оптимальное отображение на всех устройствах',
      icon: '📱'
    },
    {
      title: 'Темная тема',
      description: 'Комфортная работа в любое время суток',
      icon: '🌙'
    }
  ];

  return (
    <Box className="home-content">
      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h3" component="h1" gutterBottom color="primary">
            Добро пожаловать в MyApp
          </Typography>
          <Typography variant="h6" color="textSecondary" paragraph>
            Современное React-приложение с полным набором функций для обучения
          </Typography>
          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            {!isLoggedIn && (
              <Button 
                variant="contained" 
                size="large" 
                onClick={() => navigate('/auth')}
              >
                Начать использование
              </Button>
            )}
            <Button 
              variant="outlined" 
              size="large" 
              onClick={() => navigate('/labs')}
            >
              Смотреть лабораторные
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="feature-card">
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Typography variant="h2" sx={{ mb: 2, fontSize: '3rem' }}>
                  {feature.icon}
                </Typography>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HomeContent;