import Link from 'next/link';

export default function PhaseCard({ phase }) {
  const totalQuestions = phase.modules.reduce(
    (sum, module) => sum + module.lessons.length,
    0
  );

  return (
    <Link
      href={`/phase/${phase.id}`}
      className="block p-6 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
    >
      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
        {phase.title}
      </h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
        {phase.description}
      </p>
      <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-500">
        <span>{phase.modules.length} Modules</span>
        <span>•</span>
        <span>{totalQuestions} Questions</span>
      </div>
    </Link>
  );
}

