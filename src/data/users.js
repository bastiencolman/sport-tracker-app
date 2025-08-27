// Données des utilisateurs de l'application
export const users = {
  bastien: {
    id: 'bastien',
    username: 'Bastien',
    password: '1234',
    objective: 'prise de masse',
    currentWeek: 1,
    progress: {} // Structure: { 'week1': { 'session1': { completed: true, reps: {}, weights: {} } } }
  },
  emie: {
    id: 'emie',
    username: 'Emie',
    password: '1234',
    objective: 'perte de poids, renforcement jambes/genoux/fessiers',
    currentWeek: 1,
    progress: {}
  }
};

// Fonction pour valider les identifiants
export const validateUser = (userId, password) => {
  const user = users[userId];
  return user && user.password === password ? user : null;
};

