import React from 'react';
import {
  TextField,
  Button,
  Box,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useLoginState } from '../../hooks/useLoginState';
import { useNavigate } from 'react-router-dom';

const RegistrationForm = () => {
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

export default RegistrationForm;