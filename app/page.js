import { questionsData } from '@/data/questions';
import PhaseCard from './components/PhaseCard';
import ProgressBar from './components/ProgressBar';

export default function Home() {
  const totalQuestions = questionsData.phases.reduce(
    (sum, phase) =>
      sum +
      phase.modules.reduce(
        (moduleSum, module) => moduleSum + module.lessons.length,
        0
      ),
    0
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            Frontend Interview Prep
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-2">
            Master JavaScript functions through hands-on coding challenges
          </p>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-4">
            {totalQuestions} questions across {questionsData.phases.length}{' '}
            phases
          </p>
          <div className="max-w-md mx-auto">
            <ProgressBar
              current={0}
              total={totalQuestions}
              label="Overall Progress"
            />
          </div>
        </div>

        <div className="space-y-6">
          {questionsData.phases.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </main>
    </div>
  );
}
