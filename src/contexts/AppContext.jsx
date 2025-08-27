import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { users } from '../data/users';

// Contexte global de l'application
const AppContext = createContext();

// Actions pour le reducer
const ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SET_CURRENT_WEEK: 'SET_CURRENT_WEEK',
  UPDATE_PROGRESS: 'UPDATE_PROGRESS',
  LOAD_FROM_STORAGE: 'LOAD_FROM_STORAGE'
};

// État initial
const initialState = {
  currentUser: null,
  isAuthenticated: false,
  currentWeek: 1,
  progress: {}
};

// Reducer pour gérer les états
const appReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.LOGIN:
      return {
        ...state,
        currentUser: action.payload.user,
        isAuthenticated: true,
        currentWeek: action.payload.user.currentWeek || 1,
        progress: action.payload.user.progress || {}
      };
    
    case ACTIONS.LOGOUT:
      return {
        ...initialState
      };
    
    case ACTIONS.SET_CURRENT_WEEK:
      return {
        ...state,
        currentWeek: action.payload
      };
    
    case ACTIONS.UPDATE_PROGRESS:
      return {
        ...state,
        progress: {
          ...state.progress,
          ...action.payload
        }
      };
    
    case ACTIONS.LOAD_FROM_STORAGE:
      return {
        ...state,
        ...action.payload
      };
    
    default:
      return state;
  }
};

// Provider du contexte
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Charger les données depuis localStorage au démarrage
  useEffect(() => {
    const savedData = localStorage.getItem('sport-tracker-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        dispatch({ type: ACTIONS.LOAD_FROM_STORAGE, payload: parsedData });
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      }
    }
  }, []);

  // Sauvegarder les données dans localStorage à chaque changement
  useEffect(() => {
    if (state.isAuthenticated) {
      const dataToSave = {
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        currentWeek: state.currentWeek,
        progress: state.progress
      };
      localStorage.setItem('sport-tracker-data', JSON.stringify(dataToSave));
    }
  }, [state]);

  // Actions disponibles
  const login = (userId, password) => {
    const user = users[userId];
    if (user && user.password === password) {
      dispatch({ type: ACTIONS.LOGIN, payload: { user } });
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('sport-tracker-data');
    dispatch({ type: ACTIONS.LOGOUT });
  };

  const setCurrentWeek = (week) => {
    dispatch({ type: ACTIONS.SET_CURRENT_WEEK, payload: week });
  };

  const updateProgress = (weekId, sessionId, progressData) => {
    const newProgress = {
      [weekId]: {
        ...state.progress[weekId],
        [sessionId]: progressData
      }
    };
    dispatch({ type: ACTIONS.UPDATE_PROGRESS, payload: newProgress });
  };

  const value = {
    ...state,
    login,
    logout,
    setCurrentWeek,
    updateProgress
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personnalisé pour utiliser le contexte
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp doit être utilisé dans un AppProvider');
  }
  return context;
};

