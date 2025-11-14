import { configureStore } from '@reduxjs/toolkit';
import reviewsReducer from './slices/reviewsSlice';

export const store = configureStore({
  reducer: {
    reviews: reviewsReducer,
  },
});