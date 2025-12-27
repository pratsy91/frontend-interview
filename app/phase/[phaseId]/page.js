import { questionsData } from '@/data/questions';
import ModuleCard from '@/app/components/ModuleCard';
import ProgressBar from '@/app/components/ProgressBar';
import Link from 'next/link';

export default async function PhasePage({ params }) {
  const { phaseId } = await params;
  const phase = questionsData.phases.find((p) => p.id === phaseId);

  if (!phase) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Phase not found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6"
        >
          ← Back to Home
        </Link>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
            {phase.title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
            {phase.description}
          </p>
          <div className="max-w-md">
            <ProgressBar
              current={0}
              total={phase.modules.reduce(
                (sum, module) => sum + module.lessons.length,
                0
              )}
              label="Phase Progress"
            />
          </div>
        </div>
        <div>
          {phase.modules.map((module) => (
            <ModuleCard key={module.id} module={module} phaseId={phase.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

