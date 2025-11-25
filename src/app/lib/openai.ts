import { Message } from '../types';

export const analyzeEcoImpact = async (messages: Message[]) => {
  // Cette fonction sera implémentée plus tard avec l'API OpenAI
  // Pour l'instant, retournons une réponse simulée
  return {
    response: "Voici une recommandation éco-numérique basée sur votre demande...",
    ecoScore: {
      score: 75,
      recommendations: [
        "Activez la compression GZIP sur votre serveur",
        "Optimisez la taille des images"
      ]
    }
  };
};
