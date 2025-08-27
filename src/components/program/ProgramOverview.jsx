import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Calendar, Clock, Target } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { getUserProgram } from '../../data/programs';
import WeekCard from './WeekCard';

const ProgramOverview = () => {
  const { currentUser, currentWeek, setCurrentWeek } = useApp();
  const program = getUserProgram(currentUser?.id);

  if (!program) {
    return (
      <Card className="border-red-200">
        <CardContent className="text-center py-8">
          <Target className="h-12 w-12 mx-auto mb-4 text-red-300" />
          <p className="text-gray-500">Programme non disponible</p>
        </CardContent>
      </Card>
    );
  }

  const currentWeekData = program.weeks.find(week => week.weekNumber === currentWeek);
  const canGoPrevious = currentWeek > 1;
  const canGoNext = currentWeek < program.totalWeeks;

  const handlePreviousWeek = () => {
    if (canGoPrevious) {
      setCurrentWeek(currentWeek - 1);
    }
  };

  const handleNextWeek = () => {
    if (canGoNext) {
      setCurrentWeek(currentWeek + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation des semaines */}
      <Card className="border-red-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="h-6 w-6 text-red-600" />
              <div>
                <CardTitle className="text-xl text-gray-800">
                  Semaine {currentWeek} sur {program.totalWeeks}
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  {program.sessionsPerWeek} séances cette semaine
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousWeek}
                disabled={!canGoPrevious}
                className="border-red-300 text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Précédente
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextWeek}
                disabled={!canGoNext}
                className="border-red-300 text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                Suivante
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Progression */}
      <Card className="border-red-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Progression du programme</span>
            <span className="text-sm text-gray-600">{currentWeek}/{program.totalWeeks} semaines</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-red-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentWeek / program.totalWeeks) * 100}%` }}
            ></div>
          </div>
        </CardContent>
      </Card>

      {/* Séances de la semaine actuelle */}
      {currentWeekData && (
        <WeekCard 
          weekData={currentWeekData}
          isCurrentWeek={true}
        />
      )}

      {/* Informations sur l'objectif */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-start space-x-3">
            <Target className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Rappel de votre objectif</h4>
              <p className="text-gray-700 text-sm">{program.objective}</p>
              <div className="flex items-center space-x-4 mt-3 text-xs text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>30-40 min par séance</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>3 séances par semaine</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgramOverview;

