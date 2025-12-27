import { getQuestionById, questionsData } from "@/data/questions";
import Link from "next/link";
import Solution from "@/app/components/Solution";
import CodeEditor from "@/app/components/CodeEditor";

export default async function QuestionPage({ params }) {
  const { questionId } = await params;
  const question = getQuestionById(questionId);

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Question not found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    Easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Medium:
      "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  };

  // Find next and previous questions (across all modules and phases)
  let nextQuestion = null;
  let prevQuestion = null;
  let allQuestions = [];
  let currentIndex = -1;

  // Flatten all questions with their context
  for (const phase of questionsData.phases) {
    for (const module of phase.modules) {
      for (const lesson of module.lessons) {
        allQuestions.push({
          ...lesson,
          phaseId: phase.id,
          moduleId: module.id,
        });
      }
    }
  }

  // Find current question index
  currentIndex = allQuestions.findIndex((q) => q.id === questionId);

  // Get previous and next questions
  if (currentIndex > 0) {
    prevQuestion = allQuestions[currentIndex - 1];
  }
  if (currentIndex < allQuestions.length - 1) {
    nextQuestion = allQuestions[currentIndex + 1];
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/phase/${question.phaseId}`}
          className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6"
        >
          ← Back to {question.phaseTitle}
        </Link>

        <div className="bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-8 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                {question.title}
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-4">
                {question.phaseTitle} • {question.moduleTitle}
              </p>
            </div>
            {question.premium && (
              <span className="px-3 py-1 text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded">
                Premium
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span
              className={`px-3 py-1 text-sm font-medium rounded-full ${
                difficultyColors[question.difficulty]
              }`}
            >
              {question.difficulty}
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-500">
              {question.completionCount} completed
            </span>
          </div>

          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
              Description
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-6">
              {question.description}
            </p>

            <CodeEditor
              initialCode={`/**
 * ${question.title}
 * 
 * ${question.description}
 */

function solution() {
  // Your implementation here
  return;
}

module.exports = solution;`}
            />

            <Solution questionId={question.id} />
          </div>
        </div>

        <div className="flex items-center justify-between">
          {prevQuestion ? (
            <Link
              href={`/question/${prevQuestion.id}`}
              className="flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              ← {prevQuestion.title}
            </Link>
          ) : (
            <div></div>
          )}

          {nextQuestion ? (
            <Link
              href={`/question/${nextQuestion.id}`}
              className="flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              {nextQuestion.title} →
            </Link>
          ) : (
            <div></div>
          )}
        </div>
      </div>
    </div>
  );
}
