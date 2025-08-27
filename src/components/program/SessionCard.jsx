import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Dumbbell, Heart, Activity, ChevronRight, CheckCircle } from 'lucide-react';
import SessionDetailsModal from './SessionDetailsModal';
import { useApp } from '../../contexts/AppContext';

const SessionCard = ({ session, sessionNumber, weekNumber }) => {
  const [showDetails, setShowDetails] = useState(false);
  const { progress } = useApp();
  
  // Vérifier si la séance est complétée
  const weekKey = `week${weekNumber}`;
  const sessionKey = session.sessionId;
  const isCompleted = progress[weekKey]?.[sessionKey]?.completed || false;

  // Compter les exercices par type pour l'aperçu
  const exerciseTypes = {
    musculation: session.exercises.filter(ex => ex.type === 'musculation').length,
    core: session.exercises.filter(ex => ex.type === 'core').length,
    cardio: session.exercises.filter(ex => ex.type === 'cardio').length
  };

  // Icône selon le type d'exercice dominant
  const getSessionIcon = () => {
    if (exerciseTypes.musculation >= exerciseTypes.core && exerciseTypes.musculation >= exerciseTypes.cardio) {
      return <Dumbbell className="h-5 w-5" />;
    } else if (exerciseTypes.cardio >= exerciseTypes.core) {
      return <Heart className="h-5 w-5" />;
    } else {
      return <Activity className="h-5 w-5" />;
    }
  };

  const handleViewDetails = () => {
    setShowDetails(true);
  };

  return (
    <>
      <Card className={`border-red-200 hover:shadow-md transition-shadow cursor-pointer ${isCompleted ? 'bg-green-50 border-green-300' : ''}`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2">
              <div className={`p-2 rounded-lg ${isCompleted ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {isCompleted ? <CheckCircle className="h-5 w-5" /> : getSessionIcon()}
              </div>
              <div>
                <CardTitle className="text-base text-gray-800">
                  Séance {sessionNumber}
                </CardTitle>
                {isCompleted && (
                  <span className="text-xs text-green-600 font-medium">Terminée</span>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="space-y-3">
            {/* Durée */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="h-4 w-4" />
              <span>{session.duration}</span>
            </div>

            {/* Types d'exercices */}
            <div className="flex flex-wrap gap-2">
              {exerciseTypes.musculation > 0 && (
                <div className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                  <Dumbbell className="h-3 w-3" />
                  <span>{exerciseTypes.musculation} musculation</span>
                </div>
              )}
              {exerciseTypes.core > 0 && (
                <div className="flex items-center space-x-1 bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">
                  <Activity className="h-3 w-3" />
                  <span>{exerciseTypes.core} core</span>
                </div>
              )}
              {exerciseTypes.cardio > 0 && (
                <div className="flex items-center space-x-1 bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
                  <Heart className="h-3 w-3" />
                  <span>{exerciseTypes.cardio} cardio</span>
                </div>
              )}
            </div>

            {/* Titre de la séance */}
            <p className="text-sm text-gray-700 font-medium line-clamp-2">
              {session.title}
            </p>

            {/* Nombre total d'exercices */}
            <p className="text-xs text-gray-500">
              {session.exercises.length} exercices au total
            </p>

            {/* Bouton pour voir les détails */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleViewDetails}
              className="w-full border-red-300 text-red-600 hover:bg-red-50"
            >
              Voir les détails
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal des détails */}
      {showDetails && (
        <SessionDetailsModal 
          session={session}
          weekNumber={weekNumber}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
};

export default SessionCard;

