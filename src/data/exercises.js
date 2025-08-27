// Base de données des exercices disponibles
export const exerciseDatabase = {
  // Exercices de musculation
  'bench_press': {
    id: 'bench_press',
    name: 'Développé couché',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice de base pour les pectoraux'
  },
  'squat': {
    id: 'squat',
    name: 'Squat',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice de base pour les jambes et fessiers'
  },
  'deadlift': {
    id: 'deadlift',
    name: 'Soulevé de terre',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice complet pour le dos et les jambes'
  },
  'shoulder_press': {
    id: 'shoulder_press',
    name: 'Développé épaules',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice pour les épaules'
  },
  'bicep_curls': {
    id: 'bicep_curls',
    name: 'Curl biceps',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice d\'isolation pour les biceps'
  },
  'tricep_dips': {
    id: 'tricep_dips',
    name: 'Dips triceps',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice pour les triceps'
  },
  'leg_press': {
    id: 'leg_press',
    name: 'Presse à cuisses',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice machine pour les jambes'
  },
  'leg_extension': {
    id: 'leg_extension',
    name: 'Extension jambes',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Isolation des quadriceps'
  },
  'leg_curl': {
    id: 'leg_curl',
    name: 'Curl jambes',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Isolation des ischio-jambiers'
  },
  'calf_raises': {
    id: 'calf_raises',
    name: 'Élévations mollets',
    type: 'musculation',
    icon: 'dumbbell',
    description: 'Exercice pour les mollets'
  },

  // Exercices de core/gainage
  'plank': {
    id: 'plank',
    name: 'Planche',
    type: 'core',
    icon: 'activity',
    description: 'Gainage statique complet'
  },
  'crunches': {
    id: 'crunches',
    name: 'Crunchs',
    type: 'core',
    icon: 'activity',
    description: 'Exercice pour les abdominaux'
  },
  'russian_twists': {
    id: 'russian_twists',
    name: 'Russian twists',
    type: 'core',
    icon: 'activity',
    description: 'Exercice pour les obliques'
  },
  'mountain_climbers': {
    id: 'mountain_climbers',
    name: 'Mountain climbers',
    type: 'core',
    icon: 'activity',
    description: 'Exercice dynamique de core'
  },
  'side_plank': {
    id: 'side_plank',
    name: 'Planche latérale',
    type: 'core',
    icon: 'activity',
    description: 'Gainage latéral'
  },
  'dead_bug': {
    id: 'dead_bug',
    name: 'Dead bug',
    type: 'core',
    icon: 'activity',
    description: 'Exercice de stabilité du core'
  },

  // Exercices cardio
  'treadmill': {
    id: 'treadmill',
    name: 'Tapis de course',
    type: 'cardio',
    icon: 'heart',
    description: 'Course sur tapis'
  },
  'bike': {
    id: 'bike',
    name: 'Vélo d\'appartement',
    type: 'cardio',
    icon: 'heart',
    description: 'Vélo stationnaire'
  },
  'elliptical': {
    id: 'elliptical',
    name: 'Elliptique',
    type: 'cardio',
    icon: 'heart',
    description: 'Machine elliptique'
  },
  'hiit_burpees': {
    id: 'hiit_burpees',
    name: 'HIIT Burpees',
    type: 'cardio',
    icon: 'heart',
    description: 'Burpees en intervalles'
  },
  'hiit_jumping_jacks': {
    id: 'hiit_jumping_jacks',
    name: 'HIIT Jumping Jacks',
    type: 'cardio',
    icon: 'heart',
    description: 'Jumping jacks en intervalles'
  },
  'rowing': {
    id: 'rowing',
    name: 'Rameur',
    type: 'cardio',
    icon: 'heart',
    description: 'Exercice complet au rameur'
  }
};

// Fonction pour obtenir un exercice par son ID
export const getExercise = (exerciseId) => {
  return exerciseDatabase[exerciseId] || null;
};

// Fonction pour obtenir les exercices par type
export const getExercisesByType = (type) => {
  return Object.values(exerciseDatabase).filter(exercise => exercise.type === type);
};

