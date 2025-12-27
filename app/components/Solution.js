'use client';

import { useState, useEffect } from 'react';
import { getSolution } from '@/data/solutions/index';

export default function Solution({ questionId }) {
  const [showSolution, setShowSolution] = useState(false);
  const [solution, setSolution] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showSolution && !solution) {
      setLoading(true);
      getSolution(questionId)
        .then((sol) => {
          setSolution(sol);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error loading solution:', error);
          setLoading(false);
        });
    }
  }, [showSolution, questionId, solution]);

  return (
    <div className="mt-8">
      <button
        onClick={() => setShowSolution(!showSolution)}
        className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors mb-4"
      >
        {showSolution ? 'Hide Solution' : 'Show Solution'}
      </button>

      {showSolution && (
        <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700">
          {loading ? (
            <div className="text-center py-4">
              <p className="text-zinc-600 dark:text-zinc-400">Loading solution...</p>
            </div>
          ) : solution ? (
            <>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                Solution
              </h3>
              <div className="bg-zinc-900 dark:bg-black rounded-lg p-4 overflow-x-auto mb-4">
                <pre className="text-sm text-zinc-100 font-mono whitespace-pre-wrap">
                  <code>{solution.code}</code>
                </pre>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
                  Explanation
                </h4>
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  {solution.explanation}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-4">
              <p className="text-zinc-600 dark:text-zinc-400">
                Solution not available yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

