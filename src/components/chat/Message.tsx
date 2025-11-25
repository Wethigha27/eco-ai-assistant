import { Message as MessageType } from '@/types';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';
import React from 'react';

interface MessageProps {
  message: MessageType;
  isLast: boolean;
}

import { Variants } from 'framer-motion';

const messageVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 25
    }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: {
      duration: 0.2
    }
  }
};

// Définir les types de balises de titre valides
type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

// Composant pour les éléments de liste
const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="mb-1">{children}</li>
);

export default function Message({ message, isLast }: MessageProps) {
  // Formater le contenu avec des éléments Markdown simples
  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (!line.trim()) return <br key={i} />;
      
      // Titres (## Titre)
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length as 1 | 2 | 3 | 4 | 5 | 6;
        const HeadingTag = `h${level}` as const;
        return <HeadingTag key={i} className={`text-${7 - level}xl font-semibold mt-4 mb-2`}>
          {headingMatch[2]}
        </HeadingTag>;
      }

      // Liste à puces
      if (line.startsWith('- ')) {
        const items = line.split('\n').map((item, idx) => 
          item.trim().startsWith('- ') ? item.substring(2) : item
        );
        
        return (
          <ul key={i} className="list-disc pl-5 my-2">
            {items.map((item, idx) => (
              <ListItem key={idx}>{item}</ListItem>
            ))}
          </ul>
        );
      }

      // Liens [texte](url)
      const linkRegex = /\[(.*?)\]\((.*?)\)/g;
      const parts: Array<string | React.ReactElement> = [];
      let lastIndex = 0;
      let match;

      while ((match = linkRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <a 
            key={match.index} 
            href={match[2]} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {match[1]}
          </a>
        );
        lastIndex = match.index + match[0].length;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      return parts.length > 0 ? (
        <p key={i} className="mb-2 last:mb-0">
          {parts}
        </p>
      ) : (
        <p key={i} className="mb-2 last:mb-0">
          {line}
        </p>
      );
    });
  };

  return (
    <motion.div
      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={messageVariants}
      layout
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div 
        className={`flex max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
      >
        <div className={`flex-shrink-0 ${message.sender === 'user' ? 'ml-3' : 'mr-3'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            message.sender === 'user' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
          }`}>
            {message.sender === 'user' ? (
              <User className="w-4 h-4" />
            ) : (
              <Bot className="w-4 h-4" />
            )}
          </div>
        </div>
        
        <div 
          className={`px-4 py-3 rounded-2xl ${
            message.sender === 'user'
              ? 'bg-blue-500 text-white rounded-tr-none'
              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200 rounded-tl-none'
          }`}
        >
          <div className="prose dark:prose-invert max-w-none">
            {formatContent(message.content)}
          </div>
          <div className={`text-xs mt-1 ${
            message.sender === 'user' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
          }`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
