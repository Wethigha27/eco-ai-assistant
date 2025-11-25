'use client';

import * as React from 'react';
import { Send, Paperclip, Mic, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Déclaration des types pour les hooks React
declare global {
  interface Window {
    React: typeof React;
  }
}

// Assurez-vous que React est disponible globalement pour les outils de développement
if (typeof window !== 'undefined') {
  window.React = React;
}

interface InputAreaProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export default function InputArea({ onSendMessage, isLoading }: InputAreaProps) {
  const [message, setMessage] = React.useState('');
  const [isFocused, setIsFocused] = React.useState(false);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
      // Réinitialiser la hauteur du textarea après l'envoi
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Ajuster la hauteur du textarea automatiquement
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);

  // Animation des boutons
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        type: 'spring',
        stiffness: 500,
        damping: 30
      }
    },
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex space-x-1">
            <AnimatePresence>
              {isFocused && (
                <>
                  <motion.button
                    type="button"
                    className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Paperclip className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Smile className="w-5 h-5" />
                  </motion.button>
                </>
              )}
            </AnimatePresence>
          </div>
          
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Écrivez votre message..."
            className="w-full pl-12 pr-16 py-3 text-gray-900 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none overflow-hidden dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400 transition-all duration-200 min-h-[48px] max-h-40"
            rows={1}
            disabled={isLoading}
          />
          
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
            {!message.trim() && (
              <motion.button
                type="button"
                className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mic className="w-5 h-5" />
              </motion.button>
            )}
            
            <motion.button
              type="submit"
              disabled={!message.trim() || isLoading}
              className={`p-2 rounded-full ${
                message.trim() 
                  ? 'bg-blue-500 text-white hover:bg-blue-600' 
                  : 'text-gray-400 bg-gray-100 dark:bg-gray-700'
              } transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
              whileHover={message.trim() ? { scale: 1.05 } : {}}
              whileTap={message.trim() ? { scale: 0.95 } : {}}
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
        
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
          Appuyez sur Entrée pour envoyer, Maj+Entrée pour un saut de ligne
        </div>
      </div>
    </form>
  );
}
