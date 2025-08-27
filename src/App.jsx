import React from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import LoginScreen from './components/auth/LoginScreen';
import MainApp from './components/MainApp';
import './App.css';

// Composant interne qui utilise le contexte
const AppContent = () => {
  const { isAuthenticated } = useApp();
  
  return isAuthenticated ? <MainApp /> : <LoginScreen />;
};

// Composant App principal avec le provider
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

