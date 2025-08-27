import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SessionCard from './SessionCard';

const WeekCard = ({ weekData, isCurrentWeek = false }) => {
  return (
    <Card className={`border-red-200 ${isCurrentWeek ? 'ring-2 ring-red-200' : ''}`}>
      <CardHeader>
        <CardTitle className="text-lg text-gray-800">
          Semaine {weekData.weekNumber}
          {isCurrentWeek && (
            <span className="ml-2 text-sm bg-red-100 text-red-700 px-2 py-1 rounded-full">
              Actuelle
            </span>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
          {weekData.sessions.map((session, index) => (
            <SessionCard 
              key={session.sessionId}
              session={session}
              sessionNumber={index + 1}
              weekNumber={weekData.weekNumber}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WeekCard;

