import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SchoolIcon from '@mui/icons-material/School';

const LabsPage = () => {
  const navigate = useNavigate();

  const labs = [
    {
      id: 1,
      title: "Лабораторная работа 1",
      description: "Введение в React и компонентный подход",
      duration: "2 недели"
    },
    {
      id: 2,
      title: "Лабораторная работа 2", 
      description: "React Hooks и управление состоянием",
      duration: "2 недели"
    },
    {
      id: 3,
      title: "Лабораторная работа 3",
      description: "Маршрутизация в React приложениях",
      duration: "2 недели"
    },
    {
      id: 4,
      title: "Лабораторная работа 4",
      description: "Работа с формами и валидация",
      duration: "2 недели"
    },
    {
      id: 5,
      title: "Лабораторная работа 5",
      description: "Интеграция с UI библиотеками",
      duration: "2 недели"
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <SchoolIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        <Typography variant="h3" component="h1" gutterBottom>
          Лабораторные работы
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Список всех доступных лабораторных работ
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {labs.map((lab) => (
          <Grid item xs={12} md={6} key={lab.id}>
            <Card 
              sx={{ 
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
            >
              <CardContent sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  {lab.title}
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                  {lab.description}
                </Typography>
                <Typography variant="body2" color="primary" sx={{ mb: 2 }}>
                  Длительность: {lab.duration}
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={() => navigate(`/lab/${lab.id}`)}
                  fullWidth
                >
                  Перейти к работе
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default LabsPage;