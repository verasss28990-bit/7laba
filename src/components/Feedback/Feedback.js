import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Rating,
  Typography,
  Box,
  Alert,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { addReview } from '../../store/slices/reviewsSlice';
import './Feedback.css';

const Feedback = () => {
  const dispatch = useDispatch();
  const [rating, setRating] = useState(0);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    const newReview = {
      id: Date.now(),
      ...data,
      rating: rating,
      date: new Date().toLocaleDateString('ru-RU'),
    };
    
    dispatch(addReview(newReview));
    reset();
    setRating(0);
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  return (
    <Card className="feedback">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Оставить отзыв
        </Typography>

        {submitSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Спасибо за ваш отзыв!
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ mb: 2 }}>
            <Typography component="legend">Оценка</Typography>
            <Rating
              name="rating"
              value={rating}
              onChange={(event, newValue) => {
                setRating(newValue);
              }}
              size="large"
            />
          </Box>

          <TextField
            fullWidth
            label="Ваше имя"
            {...register('name', { required: 'Обязательное поле' })}
            error={!!errors.name}
            helperText={errors.name?.message}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Ваш отзыв"
            multiline
            rows={4}
            {...register('review', { 
              required: 'Обязательное поле',
              minLength: { value: 10, message: 'Минимум 10 символов' }
            })}
            error={!!errors.review}
            helperText={errors.review?.message}
            margin="normal"
          />

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            sx={{ mt: 2 }}
          >
            Отправить отзыв
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Feedback;