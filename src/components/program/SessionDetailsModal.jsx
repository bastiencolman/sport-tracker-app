import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Clock, Dumbbell, Heart, Activity, CheckCircle, Circle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const SessionDetailsModal = ({ session, weekNumber, onClose }) => {
  const { progress, updateProgress } = useApp();
  
  const weekKey = `week${weekNumber}`;
  const sessionKey = session.sessionId;
  const sessionProgress = progress[weekKey]?.[sessionKey] || { completed: false, exercises: {} };

  // Fonction pour obtenir l'icône selon le type d'exercice
  const getExerciseIcon = (type) => {
    switch (type) {
      case 'musculation':
        return <Dumbbell className="h-4 w-4 text-blue-600" />;
      case 'cardio':
        return <Heart className="h-4 w-4 text-red-600" />;
      case 'core':
        return <Activity className="h-4 w-4 text-purple-600" />;
      default:
        return <Circle className="h-4 w-4 text-gray-600" />;
    }
  };

  // Fonction pour obtenir la couleur de fond selon le type
  const getExerciseBackground = (type) => {
    switch (type) {
      case 'musculation':
        return 'bg-blue-50 border-blue-200';
      case 'cardio':
        return 'bg-red-50 border-red-200';
      case 'core':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  // Marquer la séance comme terminée
  const markSessionCompleted = () => {
    const newProgress = {
      completed: true,
      completedAt: new Date().toISOString(),
      exercises: sessionProgress.exercises
    };
    updateProgress(weekKey, sessionKey, newProgress);
  };

  // Marquer un exercice comme terminé
  const toggleExerciseCompleted = (exerciseId) => {
    const newExercises = {
      ...sessionProgress.exercises,
      [exerciseId]: {
        ...sessionProgress.exercises[exerciseId],
        completed: !sessionProgress.exercises[exerciseId]?.completed
      }
    };
    
    const newProgress = {
      ...sessionProgress,
      exercises: newExercises
    };
    
    updateProgress(weekKey, sessionKey, newProgress);
  };

  const completedExercises = Object.values(sessionProgress.exercises).filter(ex => ex?.completed).length;
  const totalExercises = session.exercises.length;
  const progressPercentage = totalExercises > 0 ? (completedExercises / totalExercises) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{session.title}</h2>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{session.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Circle className="h-4 w-4" />
                <span>{session.exercises.length} exercices</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Progress bar */}
        <div className="px-6 py-4 bg-gray-50 border-b">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progression</span>
            <span className="text-sm text-gray-600">{completedExercises}/{totalExercises} exercices</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-red-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="space-y-4">
            {session.exercises.map((exercise, index) => {
              const isCompleted = sessionProgress.exercises[exercise.id]?.completed || false;
              
              return (
                <Card 
                  key={exercise.id} 
                  className={`${getExerciseBackground(exercise.type)} ${isCompleted ? 'opacity-75' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-500 min-w-[2rem]">
                            {index + 1}.
                          </span>
                          {getExerciseIcon(exercise.type)}
                        </div>
                        
                        <div className="flex-1">
                          <h4 className={`font-semibold text-gray-800 ${isCompleted ? 'line-through' : ''}`}>
                            {exercise.name}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
                          
                          <div className="flex flex-wrap gap-4 mt-3 text-sm">
                            <div className="flex items-center space-x-1">
                              <span className="font-medium text-gray-700">Séries:</span>
                              <span className="text-gray-600">{exercise.sets}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="font-medium text-gray-700">Répétitions:</span>
                              <span className="text-gray-600">{exercise.reps}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="font-medium text-gray-700">Repos:</span>
                              <span className="text-gray-600">{exercise.rest}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExerciseCompleted(exercise.id)}
                        className={`ml-4 ${isCompleted ? 'text-green-600' : 'text-gray-400'}`}
                      >
                        {isCompleted ? <CheckCircle className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <Button variant="outline" onClick={onClose}>
            Retour
          </Button>
          
          <div className="flex items-center space-x-3">
            {!sessionProgress.completed && (
              <Button 
                onClick={markSessionCompleted}
                className="bg-red-600 hover:bg-red-700 text-white"
                disabled={completedExercises < totalExercises}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Marquer comme terminée
              </Button>
            )}
            
            {sessionProgress.completed && (
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Séance terminée !</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionDetailsModal;

