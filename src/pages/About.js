import React from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom color="primary">
            О проекте
          </Typography>
          
          <Box sx={{ mb: 2 }}>
            <Typography variant="body1" paragraph>
              Добро пожаловать в наше приложение! Это современное React-приложение 
              с системой аутентификации, профилями пользователей и системой отзывов.
            </Typography>
            
            <Typography variant="body1" paragraph>
              Приложение разработано с использованием современных технологий:
            </Typography>
            
            <ul>
              <li>React с функциональными компонентами и хуками</li>
              <li>Material-UI для адаптивного дизайна</li>
              <li>React Router для навигации</li>
              <li>Redux Toolkit для управления состоянием</li>
              <li>React Hook Form для работы с формами</li>
            </ul>
            
            <Typography variant="body1">
              Присоединяйтесь к нашему сообществу и делитесь своими отзывами!
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default About;