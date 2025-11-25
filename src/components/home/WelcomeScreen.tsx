'use client';

import { motion } from 'framer-motion';
import Button from '../ui/Button';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export default function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { 
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1]
          }
        }}
        style={{ maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' } as React.CSSProperties}
      >
        <div className="mb-8">
          <motion.div 
            style={{
              width: '5rem',
              height: '5rem',
              background: 'linear-gradient(to right, #4ade80, #3b82f6)',
              borderRadius: '0.5rem',
              margin: '0 auto 1.5rem auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            } as React.CSSProperties}
            animate={{ 
              rotate: [0, 10, -5, 5, 0],
              scale: [1, 1.08, 0.98, 1.03, 1],
              y: [0, -10, 5, -3, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse" as const,
              ease: "easeInOut"
            }}
            whileHover={{ 
              scale: 1.1,
              transition: { duration: 0.3 }
            }}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-10 w-10 text-white" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M13 10V3L4 14h7v7l9-11h-7z" 
              />
            </svg>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bienvenue sur <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-blue-600">Eco AI Assistant</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Votre assistant intelligent pour des décisions économiques durables et éco-responsables.
            Obtenez des analyses et recommandations personnalisées en temps réel.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: (
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 0.95, 1] }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <svg className="w-8 h-8 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </motion.div>
              ),
              title: "Analyse Intelligente",
              description: "Évaluez l'impact environnemental de vos décisions économiques."
            },
            {
              icon: (
                <motion.div
                  animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
                  transition={{ 
                    duration: 2.5,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <svg className="w-8 h-8 text-blue-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </motion.div>
              ),
              title: "Recommandations Personnalisées",
              description: "Recevez des conseils adaptés à vos besoins spécifiques."
            },
            {
              icon: (
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <svg className="w-8 h-8 text-green-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </motion.div>
              ),
              title: "Temps Réel",
              description: "Obtenez des réponses instantanées à vos questions économiques."
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { 
                  delay: 0.2 + index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 10
                }
              }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                transition: { duration: 0.3 }
              }}
              style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '0.75rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.3s ease'
              } as React.CSSProperties}
            >
              <div className="text-center">
                {feature.icon}
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { 
                delay: 0.6,
                type: "spring",
                stiffness: 100
              }
            }}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.2 }
            }}
            whileTap={{ 
              scale: 0.95,
              transition: { duration: 0.1 }
            }}
          >
            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-8 rounded-full text-lg font-semibold shadow-lg"
            >
              Commencer l'expérience
              <motion.span 
                animate={{ x: [0, 5, 0] }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop" as const
                }}
                style={{ display: 'inline-flex', alignItems: 'center' }}
              >
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.footer 
        style={{
          marginTop: '4rem',
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '0.875rem',
          lineHeight: '1.25rem'
        } as React.CSSProperties}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { 
            delay: 1,
            duration: 0.8,
            ease: "easeOut"
          }
        }}
      >
        <p>© {new Date().getFullYear()} Eco AI Assistant. Tous droits réservés.</p>
        <p className="mt-2">Conçu avec ♡ pour une économie plus durable</p>
      </motion.footer>
    </div>
  );
}
