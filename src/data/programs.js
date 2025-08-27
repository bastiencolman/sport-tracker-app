import { exerciseDatabase } from './exercises';

// Générateur de programmes personnalisés
export const generateProgram = (userId, objective) => {
  const baseProgram = {
    userId,
    objective,
    totalWeeks: 8,
    sessionsPerWeek: 3,
    weeks: []
  };

  // Génération des 8 semaines
  for (let week = 1; week <= 8; week++) {
    const weekData = {
      weekNumber: week,
      sessions: generateWeekSessions(userId, objective, week)
    };
    baseProgram.weeks.push(weekData);
  }

  return baseProgram;
};

// Génération des séances pour une semaine
const generateWeekSessions = (userId, objective, weekNumber) => {
  const sessions = [];
  
  if (userId === 'bastien') {
    // Programme prise de masse pour Bastien
    sessions.push(generateMassGainSession(weekNumber, 1));
    sessions.push(generateMassGainSession(weekNumber, 2));
    sessions.push(generateMassGainSession(weekNumber, 3));
  } else if (userId === 'emie') {
    // Programme perte de poids + renforcement pour Emie
    sessions.push(generateWeightLossSession(weekNumber, 1));
    sessions.push(generateWeightLossSession(weekNumber, 2));
    sessions.push(generateWeightLossSession(weekNumber, 3));
  }

  return sessions;
};

// Séances pour prise de masse (Bastien)
const generateMassGainSession = (week, sessionNum) => {
  const sessionId = `W${week}S${sessionNum}`;
  const progressionFactor = 1 + (week - 1) * 0.1; // Progression de 10% par semaine
  
  const sessionTemplates = {
    1: { // Séance 1 - Haut du corps
      title: `Semaine ${week} - Séance 1 : Haut du corps`,
      exercises: [
        createExercise('bench_press', Math.floor(4 * progressionFactor), '8-10', '3min'),
        createExercise('shoulder_press', Math.floor(3 * progressionFactor), '10-12', '2min'),
        createExercise('bicep_curls', Math.floor(3 * progressionFactor), '12-15', '90s'),
        createExercise('tricep_dips', Math.floor(3 * progressionFactor), '10-12', '90s'),
        createExercise('plank', 3, '45s', '60s'),
        createExercise('treadmill', 1, '10min', 'Intensité modérée')
      ]
    },
    2: { // Séance 2 - Bas du corps
      title: `Semaine ${week} - Séance 2 : Bas du corps`,
      exercises: [
        createExercise('squat', Math.floor(4 * progressionFactor), '8-10', '3min'),
        createExercise('deadlift', Math.floor(3 * progressionFactor), '6-8', '3min'),
        createExercise('leg_press', Math.floor(3 * progressionFactor), '12-15', '2min'),
        createExercise('calf_raises', Math.floor(3 * progressionFactor), '15-20', '90s'),
        createExercise('russian_twists', 3, '20 reps', '60s'),
        createExercise('bike', 1, '10min', 'Intensité modérée')
      ]
    },
    3: { // Séance 3 - Full body + cardio
      title: `Semaine ${week} - Séance 3 : Full body + cardio`,
      exercises: [
        createExercise('squat', Math.floor(3 * progressionFactor), '10-12', '2min'),
        createExercise('bench_press', Math.floor(3 * progressionFactor), '10-12', '2min'),
        createExercise('deadlift', Math.floor(2 * progressionFactor), '8-10', '3min'),
        createExercise('mountain_climbers', 3, '30s', '60s'),
        createExercise('hiit_burpees', 3, '20s on/40s off', '2min'),
        createExercise('elliptical', 1, '12min', 'Intensité modérée')
      ]
    }
  };

  const template = sessionTemplates[sessionNum];
  return {
    sessionId,
    title: template.title,
    duration: '35-40 minutes',
    exercises: template.exercises
  };
};

// Séances pour perte de poids + renforcement (Emie)
const generateWeightLossSession = (week, sessionNum) => {
  const sessionId = `W${week}S${sessionNum}`;
  const progressionFactor = 1 + (week - 1) * 0.1;
  
  const sessionTemplates = {
    1: { // Séance 1 - Jambes/Fessiers + Cardio
      title: `Semaine ${week} - Séance 1 : Jambes/Fessiers + Cardio`,
      exercises: [
        createExercise('squat', Math.floor(4 * progressionFactor), '12-15', '90s'),
        createExercise('leg_press', Math.floor(3 * progressionFactor), '15-18', '90s'),
        createExercise('leg_extension', Math.floor(3 * progressionFactor), '12-15', '60s'),
        createExercise('leg_curl', Math.floor(3 * progressionFactor), '12-15', '60s'),
        createExercise('plank', 3, '30-45s', '60s'),
        createExercise('hiit_jumping_jacks', 4, '30s on/30s off', '90s'),
        createExercise('treadmill', 1, '8min', 'Intensité élevée')
      ]
    },
    2: { // Séance 2 - Renforcement genoux + Core
      title: `Semaine ${week} - Séance 2 : Renforcement genoux + Core`,
      exercises: [
        createExercise('leg_extension', Math.floor(3 * progressionFactor), '15-20', '60s'),
        createExercise('leg_curl', Math.floor(3 * progressionFactor), '15-20', '60s'),
        createExercise('calf_raises', Math.floor(3 * progressionFactor), '20-25', '60s'),
        createExercise('dead_bug', 3, '10 par côté', '60s'),
        createExercise('side_plank', 3, '20-30s par côté', '60s'),
        createExercise('russian_twists', 3, '25 reps', '60s'),
        createExercise('bike', 1, '12min', 'Intervalles')
      ]
    },
    3: { // Séance 3 - HIIT + Renforcement global
      title: `Semaine ${week} - Séance 3 : HIIT + Renforcement global`,
      exercises: [
        createExercise('squat', Math.floor(3 * progressionFactor), '15-20', '60s'),
        createExercise('mountain_climbers', 4, '30s', '60s'),
        createExercise('hiit_burpees', 3, '20s on/40s off', '90s'),
        createExercise('crunches', 3, '20-25', '60s'),
        createExercise('plank', 3, '30-60s', '60s'),
        createExercise('rowing', 1, '10min', 'Intensité élevée')
      ]
    }
  };

  const template = sessionTemplates[sessionNum];
  return {
    sessionId,
    title: template.title,
    duration: '30-35 minutes',
    exercises: template.exercises
  };
};

// Fonction utilitaire pour créer un exercice
const createExercise = (exerciseId, sets, reps, rest) => {
  const baseExercise = exerciseDatabase[exerciseId];
  if (!baseExercise) {
    console.warn(`Exercice non trouvé: ${exerciseId}`);
    return null;
  }

  return {
    id: `${exerciseId}_${Date.now()}_${Math.random()}`,
    ...baseExercise,
    sets,
    reps,
    rest,
    completed: false
  };
};

// Programmes pré-générés pour chaque utilisateur
export const programs = {
  bastien: generateProgram('bastien', 'prise de masse'),
  emie: generateProgram('emie', 'perte de poids, renforcement jambes/genoux/fessiers')
};

// Fonction pour obtenir le programme d'un utilisateur
export const getUserProgram = (userId) => {
  return programs[userId] || null;
};

