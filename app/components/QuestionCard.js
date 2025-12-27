import Link from 'next/link';

export default function QuestionCard({ question, phaseId, moduleId }) {
  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Hard: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };

  return (
    <Link
      href={`/question/${question.id}`}
      className="block p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          {question.title}
        </h3>
        {question.premium && (
          <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded">
            Premium
          </span>
        )}
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
        {question.description}
      </p>
      <div className="flex items-center gap-3 flex-wrap">
        <span
          className={`px-2.5 py-1 text-xs font-medium rounded-full ${difficultyColors[question.difficulty]}`}
        >
          {question.difficulty}
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-500">
          {question.completionCount} completed
        </span>
      </div>
    </Link>
  );
}

