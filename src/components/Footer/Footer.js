import React, { useState } from 'react';
import { 
  SpeedDial, 
  SpeedDialAction, 
  SpeedDialIcon,
  Typography,
  Box,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';
import FeedbackIcon from '@mui/icons-material/Feedback';
import EmailIcon from '@mui/icons-material/Email';
import ShareIcon from '@mui/icons-material/Share';
import SupportIcon from '@mui/icons-material/Support';
import './Footer.css';

const Footer = () => {
  const [open, setOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const showMessage = (message, severity = 'info') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleFeedbackClick = () => {
    setFeedbackOpen(true);
    setOpen(false);
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:support@example.com?subject=Обратная связь&body=Здравствуйте!';
    setOpen(false);
    showMessage('Открывается почтовый клиент...');
  };

  const handleShareClick = () => {
    if (navigator.share) {
      navigator.share({
        title: 'MyApp',
        text: 'Посмотрите на это замечательное приложение!',
        url: window.location.href,
      })
      .then(() => showMessage('Спасибо за sharing!', 'success'))
      .catch((error) => showMessage('Ошибка при sharing: ' + error, 'error'));
    } else {
      navigator.clipboard.writeText(window.location.href)
        .then(() => showMessage('Ссылка скопирована в буфер обмена!', 'success'))
        .catch(() => showMessage('Не удалось скопировать ссылку', 'error'));
    }
    setOpen(false);
  };

  const handleSupportClick = () => {
    setSupportOpen(true);
    setOpen(false);
  };

  const handleFeedbackSubmit = () => {
    setFeedbackOpen(false);
    showMessage('Спасибо за ваш отзыв!', 'success');
  };

  const handleSupportSubmit = () => {
    setSupportOpen(false);
    showMessage('Ваш запрос в поддержку отправлен!', 'success');
  };

  const actions = [
    { icon: <FeedbackIcon />, name: 'Обратная связь', action: handleFeedbackClick },
    { icon: <EmailIcon />, name: 'Написать нам', action: handleEmailClick },
    { icon: <ShareIcon />, name: 'Поделиться', action: handleShareClick },
    { icon: <SupportIcon />, name: 'Поддержка', action: handleSupportClick },
  ];

  return (
    <Box component="footer" className="footer">
      <Box className="footer-content">
        <Typography variant="body2" color="textSecondary" align="center">
          © 2025 MyApp. Все права защищены.
        </Typography>
        
        <SpeedDial
          ariaLabel="Быстрые действия"
          sx={{ 
            position: 'fixed', 
            bottom: 24, 
            right: 24,
          }}
          icon={<SpeedDialIcon />}
          onClose={() => setOpen(false)}
          onOpen={() => setOpen(true)}
          open={open}
        >
          {actions.map((action) => (
            <SpeedDialAction
              key={action.name}
              icon={action.icon}
              tooltipTitle={action.name}
              onClick={action.action}
            />
          ))}
        </SpeedDial>

        {/* Диалог обратной связи */}
        <Dialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Обратная связь</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Ваше имя"
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Email"
              type="email"
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Сообщение"
              multiline
              rows={4}
              fullWidth
              variant="outlined"
              placeholder="Расскажите, что вам нравится или что можно улучшить..."
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setFeedbackOpen(false)}>Отмена</Button>
            <Button onClick={handleFeedbackSubmit} variant="contained">
              Отправить
            </Button>
          </DialogActions>
        </Dialog>

        {/* Диалог поддержки */}
        <Dialog open={supportOpen} onClose={() => setSupportOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Служба поддержки</DialogTitle>
          <DialogContent>
            <Typography variant="body1" paragraph>
              Если у вас возникли проблемы с приложением, пожалуйста, опишите их ниже:
            </Typography>
            <TextField
              margin="dense"
              label="Тема"
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Описание проблемы"
              multiline
              rows={4}
              fullWidth
              variant="outlined"
              placeholder="Подробно опишите проблему, с которой столкнулись..."
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSupportOpen(false)}>Отмена</Button>
            <Button onClick={handleSupportSubmit} variant="contained">
              Отправить в поддержку
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar для уведомлений */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert 
            onClose={() => setSnackbar({ ...snackbar, open: false })} 
            severity={snackbar.severity}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default Footer;