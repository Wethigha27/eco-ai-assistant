import axios from 'axios';

export const generateAIResponse = async (message: string): Promise<string> => {
  try {
    const apiKey = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
    
    if (!apiKey) {
      throw new Error('Clé API OpenRouter manquante');
    }

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `Tu es un assistant éco-numérique expert en développement durable et en éco-conception web. Tu aides les utilisateurs à comprendre et à mettre en pratique les principes du numérique responsable. Tu donnes des conseils pratiques et concrets pour réduire l'empreinte environnementale des sites web et des applications.`
          },
          { 
            role: "user", 
            content: message 
          }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000',
          'X-Title': 'Eco AI Assistant',
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.data.choices[0]?.message?.content || "Désolé, je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error('Erreur avec OpenRouter:', error);
    if (axios.isAxiosError(error)) {
      console.error('Détails:', error.response?.data);
    }
    return "Je suis désolé, je rencontre un problème pour traiter votre demande.";
  }
};