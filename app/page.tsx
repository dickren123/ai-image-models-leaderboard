import modelsData from '../data/models.json';

interface Model {
  rank: number;
  name: string;
  developer: string;
  releaseDate: string;
  parameters: string;
  speed: string;
  quality: number;
  license: string;
  strengths: string[];
  weaknesses: string[];
  url: string;
  lastUpdated: string;
}

export default function Home() {
  const models: Model[] = modelsData;
  const lastUpdate = models[0]?.lastUpdated || 'Unknown';

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            🎨 AI Image Models Leaderboard
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Weekly updated ranking of the best AI image generation models
          </p>
          <p className="text-sm text-gray-500">
            Last updated: {lastUpdate}
          </p>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Model
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Developer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Quality
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Speed
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    License
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">
                    Parameters
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {models.map((model) => (
                  <tr key={model.rank} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className={`text-2xl font-bold ${
                          model.rank === 1 ? 'text-yellow-500' :
                          model.rank === 2 ? 'text-gray-400' :
                          model.rank === 3 ? 'text-orange-600' :
                          'text-gray-600'
                        }`}>
                          {model.rank === 1 ? '🥇' :
                           model.rank === 2 ? '🥈' :
                           model.rank === 3 ? '🥉' :
                           `#${model.rank}`}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <a 
                          href={model.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-lg font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {model.name}
                        </a>
                        <div className="mt-2 space-y-1">
                          <div className="flex flex-wrap gap-1">
                            <span className="text-xs text-gray-500">Strengths:</span>
                            {model.strengths.slice(0, 3).map((strength, i) => (
                              <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                {strength}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            <span className="text-xs text-gray-500">Weaknesses:</span>
                            {model.weaknesses.slice(0, 2).map((weakness, i) => (
                              <span key={i} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                {weakness}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{model.developer}</div>
                      <div className="text-xs text-gray-500">{model.releaseDate}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-gray-900">{model.quality}</span>
                        <span className="text-sm text-gray-500 ml-1">/10</span>
                      </div>
                      <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${model.quality * 10}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        model.speed === 'Fast' ? 'bg-green-100 text-green-800' :
                        model.speed === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {model.speed}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        model.license === 'Open' ? 'bg-purple-100 text-purple-800' :
                        model.license === 'Mixed' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {model.license}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {model.parameters}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-gray-500">
          <p className="mb-2">
            Data is updated weekly based on community feedback, benchmark results, and real-world usage.
          </p>
          <p>
            Contribute on{' '}
            <a 
              href="https://github.com/dickren/ai-image-models-leaderboard" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
