import React, { useState } from 'react';
import {
  Container,
  Paper,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Typography,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useLoginState } from '../hooks/useLoginState';
import { useNavigate } from 'react-router-dom';

const AuthPage = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [loginError, setLoginError] = useState('');
  const { login } = useLoginState();
  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
    setLoginError('');
  };

  const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
      if (data.email === 'user@example.com' && data.password === 'password') {
        const userData = {
          name: 'Пользователь',
          email: data.email,
        };
        login(userData);
        navigate('/');
      } else {
        setLoginError('Неверный email или пароль. Используйте: user@example.com / password');
      }
    };

    return (
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
        {loginError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {loginError}
          </Alert>
        )}
        
        <TextField
          margin="normal"
          fullWidth
          label="Email"
          defaultValue="user@example.com"
          {...register('email', { 
            required: 'Обязательное поле',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Некорректный email'
            }
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        
        <TextField
          margin="normal"
          fullWidth
          label="Пароль"
          type="password"
          defaultValue="password"
          {...register('password', { required: 'Обязательное поле' })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
        >
          Войти
        </Button>
        
        <Typography variant="body2" color="textSecondary" align="center">
          Тестовые данные: user@example.com / password
        </Typography>
      </Box>
    );
  };

  const RegistrationForm = () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const password = watch('password');

    const onSubmit = (data) => {
      const userData = {
        name: data.name,
        email: data.email,
      };
      login(userData);
      navigate('/');
    };

    return (
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
        <TextField
          margin="normal"
          fullWidth
          label="Имя"
          {...register('name', { required: 'Обязательное поле' })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
        
        <TextField
          margin="normal"
          fullWidth
          label="Email"
          {...register('email', { 
            required: 'Обязательное поле',
            pattern: {
              value: /^\S+@\S+$/i,
              message: 'Некорректный email'
            }
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        
        <TextField
          margin="normal"
          fullWidth
          label="Пароль"
          type="password"
          {...register('password', { 
            required: 'Обязательное поле',
            minLength: { value: 6, message: 'Минимум 6 символов' }
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <TextField
          margin="normal"
          fullWidth
          label="Подтвердите пароль"
          type="password"
          {...register('confirmPassword', { 
            required: 'Обязательное поле',
            validate: value => value === password || 'Пароли не совпадают'
          })}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 3, mb: 2 }}
        >
          Зарегистрироваться
        </Button>
      </Box>
    );
  };

  return (
    <Container component="main" maxWidth="sm" sx={{ mt: 8, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          MyApp
        </Typography>
        <Typography variant="body1" color="textSecondary" align="center" sx={{ mb: 3 }}>
          Добро пожаловать! Войдите или зарегистрируйтесь
        </Typography>

        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={currentTab} onChange={handleTabChange} centered>
            <Tab label="Вход" />
            <Tab label="Регистрация" />
          </Tabs>
        </Box>

        {currentTab === 0 ? <LoginForm /> : <RegistrationForm />}
      </Paper>
    </Container>
  );
};

export default AuthPage;