import React from 'react';
import {
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useLoginState } from '../../hooks/useLoginState';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const { login } = useLoginState();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    const userData = {
      name: data.name,
      email: data.email,
    };
    login(userData);
    navigate('/');
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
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
    </Box>
  );
};

export default LoginForm;