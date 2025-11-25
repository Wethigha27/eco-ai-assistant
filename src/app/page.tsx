'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import WelcomeScreen from '@/components/home/WelcomeScreen';
import type { EcoScore as EcoScoreType } from '@/types';

// Définir les interfaces pour les props des composants
interface ChatWindowProps {
  onEcoScoreUpdate: (score: EcoScoreType) => void;
  showWelcome: boolean;
}

interface EcoScoreProps {
  score: EcoScoreType;
}

// Importer les composants dynamiquement
const ChatWindow = dynamic<Omit<ChatWindowProps, 'showWelcome'>>(
  () => import('@/components/chat/ChatWindow'),
  { 
    loading: () => (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de l'assistant...</p>
        </div>
      </div>
    )
  }
);

const EcoScore = dynamic<EcoScoreProps>(
  () => import('@/components/eco/EcoScore'),
  { 
    loading: () => (
      <div className="h-32 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl animate-pulse p-6">
        <div className="h-4 bg-white rounded w-1/3 mb-4"></div>
        <div className="space-y-2">
          <div className="h-3 bg-white rounded w-5/6"></div>
          <div className="h-3 bg-white rounded w-4/6"></div>
        </div>
      </div>
    )
  }
);

export default function Home() {
  const [ecoScore, setEcoScore] = React.useState<EcoScoreType | null>(null);
  const [showChat, setShowChat] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    // Simuler un temps de chargement
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const handleEcoScoreUpdate = (score: EcoScoreType) => {
    setEcoScore(score);
  };

  const handleGetStarted = () => {
    setShowChat(true);
    // Faire défiler vers le haut de la page
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-t-green-500 border-r-blue-500 border-b-green-500 border-l-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-800">Chargement...</h2>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {!showChat ? (
        <WelcomeScreen onGetStarted={handleGetStarted} />
      ) : (
        <motion.main 
          key="chat-interface"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8"
        >
          <div className="max-w-7xl mx-auto">
            <motion.header 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8 text-center"
            >
              <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600 mb-2">
                Eco AI Assistant
              </h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Votre compagnon intelligent pour des décisions économiques durables et éco-responsables
              </p>
            </motion.header>

            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                  <ChatWindow onEcoScoreUpdate={handleEcoScoreUpdate} />
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <motion.div 
                  className="bg-white rounded-2xl shadow-xl p-6 h-full border border-gray-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800">Votre Score Écologique</h2>
                  </div>
                  
                  {ecoScore ? (
                    <EcoScore score={ecoScore} />
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="text-gray-500">Discutez avec l'assistant pour obtenir votre score écologique personnalisé.</p>
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
