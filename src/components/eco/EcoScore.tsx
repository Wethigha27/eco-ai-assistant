import { EcoScore as EcoScoreType } from '../../app/types';

interface EcoScoreProps {
  score: EcoScoreType;
}

export default function EcoScore({ score }: EcoScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  // Vérifier si le score est défini
  if (!score || typeof score.score !== 'number') {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Votre score éco-numérique</h3>
        <p className="text-gray-600">Posez des questions à l'assistant pour obtenir votre premier score éco-numérique.</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow h-full">
      <h3 className="text-lg font-semibold mb-4">Votre score éco-numérique</h3>
      
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              className="text-gray-200"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="40"
              cx="50"
              cy="50"
            />
            <circle
              className={`${getScoreColor(score.score)}`}
              strokeWidth="10"
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              strokeDasharray="251.2"
              strokeDashoffset={251.2 - (251.2 * (score.score || 0)) / 100}
              r="40"
              cx="50"
              cy="50"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(score.score)}`}>
              {Math.round(score.score)}/100
            </span>
          </div>
        </div>
      </div>

      {score.recommendations?.length > 0 && (
        <div className="mt-6">
          <h4 className="font-medium text-gray-700 mb-2">Recommandations :</h4>
          <ul className="space-y-2">
            {score.recommendations.map((rec, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-2">•</span>
                <span className="text-sm text-gray-600">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {score.details && (
        <div className="mt-6 pt-4 border-t border-gray-100">
          <h4 className="font-medium text-gray-700 mb-3">Détails du score :</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Efficacité énergétique :</span>
              <span className="font-medium">{score.details.energyEfficiency}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Optimisation des ressources :</span>
              <span className="font-medium">{score.details.resourceOptimization}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Bonnes pratiques :</span>
              <span className="font-medium">{score.details.bestPractices}%</span>
            </div>
          </div>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Votre score est mis à jour en fonction de vos interactions avec l'assistant et des bonnes pratiques que vous appliquez.
        </p>
      </div>
    </div>
  );
}
