import { useState, useEffect } from 'react';

export const useLoginState = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userData = localStorage.getItem('user');
    
    setIsLoggedIn(loggedIn);
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        setUser({ name: 'Пользователь', email: '' });
      }
    }
  }, []);

  const login = (userData) => {
    setIsLoggedIn(true);
    const userInfo = {
      name: userData.name || 'Пользователь',
      email: userData.email || '',
      ...userData
    };
    setUser(userInfo);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(userInfo));
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('user');
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return { isLoggedIn, user, login, logout, updateUser };
};