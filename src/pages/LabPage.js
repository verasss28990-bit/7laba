import React from 'react';
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Breadcrumbs,
  Link,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import SchoolIcon from '@mui/icons-material/School';

const LabPage = () => {
  const { labId } = useParams();
  const navigate = useNavigate();

  const labContent = {
    1: {
      title: "Лабораторная работа 1",
      description: "Введение в React и компонентный подход",
      tasks: [
        "Создание функциональных компонентов",
        "Работа с props и state",
        "Обработка событий",
        "Жизненный цикл компонентов"
      ]
    },
    2: {
      title: "Лабораторная работа 2",
      description: "React Hooks и управление состоянием",
      tasks: [
        "Использование useState и useEffect",
        "Кастомные хуки",
        "Управление сложным состоянием",
        "Оптимизация производительности"
      ]
    },
    3: {
      title: "Лабораторная работа 3",
      description: "Маршрутизация в React приложениях",
      tasks: [
        "Настройка React Router",
        "Динамические маршруты",
        "Защищенные маршруты",
        "Навигация и история"
      ]
    },
    4: {
      title: "Лабораторная работа 4",
      description: "Работа с формами и валидация",
      tasks: [
        "Управление состоянием форм",
        "Валидация данных",
        "Обработка отправки форм",
        "Интеграция с React Hook Form"
      ]
    },
    5: {
      title: "Лабораторная работа 5",
      description: "Интеграция с UI библиотеками",
      tasks: [
        "Работа с Material-UI",
        "Адаптивный дизайн",
        "Темы и кастомизация",
        "Доступность (a11y)"
      ]
    }
  };

  const lab = labContent[labId];

  if (!lab) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Card>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h4" color="error" gutterBottom>
              Лабораторная работа не найдена
            </Typography>
            <Button 
              variant="contained" 
              onClick={() => navigate('/')}
              sx={{ mt: 2 }}
            >
              Вернуться на главную
            </Button>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          underline="hover"
          color="inherit"
          onClick={() => navigate('/')}
          sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Главная
        </Link>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <SchoolIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          {lab.title}
        </Typography>
      </Breadcrumbs>

      <Card>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom color="primary">
            {lab.title}
          </Typography>
          
          <Typography variant="h6" color="textSecondary" paragraph>
            {lab.description}
          </Typography>

          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Задачи лабораторной работы:
            </Typography>
            <Box component="ul" sx={{ pl: 2 }}>
              {lab.tasks.map((task, index) => (
                <Typography component="li" variant="body1" key={index} sx={{ mb: 1 }}>
                  {task}
                </Typography>
              ))}
            </Box>
          </Box>

          <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
            <Button 
              variant="contained" 
              onClick={() => navigate('/')}
            >
              На главную
            </Button>
            <Button 
              variant="outlined"
              onClick={() => navigate(-1)}
            >
              Назад
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default LabPage;