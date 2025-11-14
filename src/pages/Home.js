import React from 'react';
import { Grid, Container, useTheme, useMediaQuery } from '@mui/material';
import HomeContent from '../components/HomeContent/HomeContent';
import Feedback from '../components/Feedback/Feedback';
import ReviewList from '../components/ReviewList/ReviewList';
import { useLoginState } from '../hooks/useLoginState';

const Home = () => {
  const { isLoggedIn } = useLoginState();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={isLoggedIn ? 8 : 12}>
          <HomeContent />
        </Grid>
        
        {isLoggedIn && (
          <Grid item xs={12} md={4}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Feedback />
              </Grid>
              <Grid item xs={12}>
                <ReviewList />
              </Grid>
            </Grid>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default Home;