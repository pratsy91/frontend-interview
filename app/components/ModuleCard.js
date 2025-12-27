import QuestionCard from './QuestionCard';

export default function ModuleCard({ module, phaseId }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
        {module.title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {module.lessons.map((question) => (
          <QuestionCard
            key={question.id}
            question={question}
            phaseId={phaseId}
            moduleId={module.id}
          />
        ))}
      </div>
    </div>
  );
}

