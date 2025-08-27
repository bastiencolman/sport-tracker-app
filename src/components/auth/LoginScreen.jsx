import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Lock, Dumbbell } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const LoginScreen = () => {
  const [selectedUser, setSelectedUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useApp();

  const users = [
    { id: 'bastien', name: 'Bastien', objective: 'Prise de masse' },
    { id: 'emie', name: 'Emie', objective: 'Perte de poids & Renforcement' }
  ];

  const handleLogin = () => {
    if (!selectedUser) {
      setError('Veuillez sélectionner un profil');
      return;
    }
    
    if (!password) {
      setError('Veuillez saisir votre mot de passe');
      return;
    }

    const success = login(selectedUser, password);
    if (!success) {
      setError('Mot de passe incorrect');
      setPassword('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-red-200">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-red-600 p-3 rounded-full">
              <Dumbbell className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Sport Tracker
          </CardTitle>
          <CardDescription className="text-gray-600">
            Stade Toulousain - Programmes Personnalisés
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Sélection du profil */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User className="h-4 w-4" />
              Sélectionnez votre profil
            </label>
            <div className="grid gap-2">
              {users.map((user) => (
                <Button
                  key={user.id}
                  variant={selectedUser === user.id ? "default" : "outline"}
                  className={`justify-start h-auto p-4 ${
                    selectedUser === user.id 
                      ? 'bg-red-600 hover:bg-red-700 text-white border-red-600' 
                      : 'hover:bg-red-50 hover:border-red-300'
                  }`}
                  onClick={() => {
                    setSelectedUser(user.id);
                    setError('');
                  }}
                >
                  <div className="text-left">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-xs opacity-80">{user.objective}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Saisie du mot de passe */}
          {selectedUser && (
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Mot de passe
              </label>
              <Input
                type="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                onKeyPress={handleKeyPress}
                className="border-gray-300 focus:border-red-500 focus:ring-red-500"
              />
            </div>
          )}

          {/* Message d'erreur */}
          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
              {error}
            </div>
          )}

          {/* Bouton de connexion */}
          <Button 
            onClick={handleLogin}
            disabled={!selectedUser || !password}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3"
          >
            Se connecter
          </Button>

          {/* Aide */}
          <div className="text-xs text-gray-500 text-center">
            Mot de passe par défaut : 1234
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginScreen;

