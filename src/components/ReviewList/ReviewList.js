import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Rating,
  Divider,
} from '@mui/material';
import { useSelector } from 'react-redux';
import './ReviewList.css';

const ReviewList = () => {
  const reviews = useSelector(state => state.reviews.items);

  if (reviews.length === 0) {
    return (
      <Card className="review-list">
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Отзывы
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Пока нет отзывов. Будьте первым!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="review-list">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Отзывы ({reviews.length})
        </Typography>
        
        <Box className="reviews-container">
          {reviews.map((review, index) => (
            <Box key={review.id}>
              <Box className="review-item" sx={{ py: 2 }}>
                <Box className="review-header" sx={{ mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {review.name}
                  </Typography>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>
                
                <Typography variant="body2" className="review-text" sx={{ mb: 1 }}>
                  {review.review}
                </Typography>
                
                <Typography variant="caption" color="textSecondary">
                  {review.date}
                </Typography>
              </Box>
              
              {index < reviews.length - 1 && <Divider />}
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default ReviewList;