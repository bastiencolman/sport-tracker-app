import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, User, Target } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import ProgramOverview from './program/ProgramOverview';

const MainApp = () => {
  const { currentUser, logout } = useApp();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-red-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Sport Tracker</h1>
                <p className="text-sm text-gray-600">Stade Toulousain</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700 font-medium">{currentUser?.username}</span>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleLogout}
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Carte de bienvenue */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-800">
                Bienvenue {currentUser?.username} !
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-red-600" />
                  <span className="text-gray-700">
                    <strong>Objectif :</strong> {currentUser?.objective}
                  </span>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-gray-700">
                    Votre programme personnalisé sur 8 semaines vous attend ! 
                    Chaque semaine comprend 3 séances d'entraînement de 30-40 minutes.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Programme d'entraînement */}
          <ProgramOverview />
        </div>
      </main>
    </div>
  );
};

export default MainApp;

