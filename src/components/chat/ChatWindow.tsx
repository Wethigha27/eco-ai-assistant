'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Message as MessageType, EcoScore as EcoScoreType } from '@/types';
import Message from './Message';
import InputArea from './InputArea';
import { generateAIResponse } from '../../services/openai';
import { AnimatePresence, motion } from 'framer-motion';

interface ChatWindowProps {
  onEcoScoreUpdate: (score: EcoScoreType) => void;
  showWelcome?: boolean;
}

export default function ChatWindow({ onEcoScoreUpdate }: ChatWindowProps) {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const generateResponse = useCallback(async (content: string): Promise<string> => {
    try {
      return await generateAIResponse(content);
    } catch (error) {
      console.error('Erreur:', error);
      return "Je suis désolé, une erreur s'est produite lors de la génération de la réponse.";
    }
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: MessageType = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    try {
      setIsLoading(true);
      
      const botResponse = await generateResponse(content);
      
      const botMessage: MessageType = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'assistant',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      
      const mockEcoScore: EcoScoreType = {
        score: Math.floor(Math.random() * 100),
        recommendations: [
          'Utilisez des énergies renouvelables',
          'Réduisez votre consommation de papier'
        ],
        details: {
          energyEfficiency: Math.floor(Math.random() * 100),
          resourceOptimization: Math.floor(Math.random() * 100),
          bestPractices: Math.floor(Math.random() * 100)
        }
      };
      onEcoScoreUpdate(mockEcoScore);
    } catch (error) {
      console.error('Erreur lors de la génération de la réponse:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <motion.div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 4rem)',
        maxWidth: '56rem',
        margin: '0 auto',
        padding: '1rem'
      } as React.CSSProperties}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: { 
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1]
        }
      }}
    >
      <motion.div 
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem'
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { 
            delay: 0.2,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1]
          }
        }}
      >
        <motion.h1 
          style={{
            fontSize: '1.5rem',
            lineHeight: '2rem',
            fontWeight: 700,
            background: 'linear-gradient(to right, #2563eb, #10b981)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            transition: { 
              delay: 0.3,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1]
            }
          }}
        >
          Assistant Éco-Numérique
        </motion.h1>
        <motion.div 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            transition: { 
              delay: 0.4,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1]
            }
          }}
        >
          <motion.span 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              lineHeight: '1rem',
              fontWeight: 500,
              backgroundColor: 'rgba(209, 250, 229, 1)',
              color: 'rgba(22, 101, 52, 1)'
            }}
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(16, 185, 129, 0.7)',
                '0 0 0 10px rgba(16, 185, 129, 0)',
                '0 0 0 0 rgba(16, 185, 129, 0)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'loop' as const,
              ease: 'easeOut'
            }}
          >
            <span style={{
              width: '0.5rem',
              height: '0.5rem',
              marginRight: '0.375rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(16, 185, 129, 1)'
            }}></span>
            En ligne
          </motion.span>
        </motion.div>
      </motion.div>
      <motion.div 
        style={{
          flex: 1,
          overflowY: 'auto',
          borderRadius: '0.75rem',
          backgroundColor: 'white',
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          padding: '1rem',
          marginBottom: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          position: 'relative'
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          transition: { 
            delay: 0.3,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1]
          }
        }}
      >
        {messages.length === 0 ? (
          <motion.div 
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '2rem'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { 
                delay: 0.4,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1]
              }
            }}
          >
            <motion.div 
              style={{
                backgroundColor: 'rgba(219, 234, 254, 1)',
                padding: '1rem',
                borderRadius: '9999px',
                marginBottom: '1rem'
              }}
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: 'reverse' as const,
                ease: 'easeInOut'
              }}
            >
              <svg 
                style={{
                  width: '3rem',
                  height: '3rem',
                  color: 'rgba(59, 130, 246, 1)'
                }} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </motion.div>
            <motion.h2 
              style={{
                fontSize: '1.25rem',
                lineHeight: '1.75rem',
                fontWeight: 600,
                color: 'rgba(31, 41, 55, 1)',
                marginBottom: '0.5rem'
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { 
                  delay: 0.5,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1]
                }
              }}
            >
              Bienvenue sur l'assistant éco-numérique
            </motion.h2>
            <motion.p 
              style={{
                color: 'rgba(75, 85, 99, 1)',
                maxWidth: '28rem',
                margin: '0 auto'
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { 
                  delay: 0.6,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1]
                }
              }}
            >
              Posez-moi vos questions sur l'éco-conception, le développement durable ou l'optimisation énergétique des applications.
            </motion.p>
            <div 
              style={{
                marginTop: '1.5rem',
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '0.75rem',
                width: '100%',
                maxWidth: '32rem'
              }}
              className="sm:grid-cols-2"
            >
              <button 
                onClick={() => handleSendMessage("Comment réduire ma consommation d'énergie ?")}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: '1px solid rgba(229, 231, 235, 1)',
                  backgroundColor: 'transparent',
                  transition: 'background-color 0.2s',
                  fontSize: '0.875rem',
                  lineHeight: '1.25rem',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.5 : 1
                } as React.CSSProperties}
                disabled={isLoading}
              >
                💡 Comment réduire ma consommation d'énergie ?
              </button>
              <button 
                onClick={() => handleSendMessage("Donne-moi des conseils pour un site web éco-responsable")}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem',
                  borderRadius: '0.5rem',
                  border: '1px solid rgba(229, 231, 235, 1)',
                  backgroundColor: 'transparent',
                  transition: 'background-color 0.2s',
                  fontSize: '0.875rem',
                  lineHeight: '1.25rem',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.5 : 1
                } as React.CSSProperties}
                disabled={isLoading}
              >
                🌱 Site web éco-responsable
              </button>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            {messages.map((message, index) => (
              <Message 
                key={message.id} 
                message={message} 
                isLast={index === messages.length - 1} 
              />
            ))}
            <div ref={messagesEndRef} />
          </AnimatePresence>
        )}
      </motion.div>
      <InputArea 
        onSendMessage={handleSendMessage} 
        isLoading={isLoading}
      />
    </motion.div>
  );
}