'use client';

import { useState } from 'react';

export default function CodeEditor({ initialCode = '', onCodeChange }) {
  const [code, setCode] = useState(initialCode);

  const handleChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    if (onCodeChange) {
      onCodeChange(newCode);
    }
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Your Solution
        </h3>
        <button
          onClick={() => setCode(initialCode)}
          className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          Reset
        </button>
      </div>
      <div className="bg-zinc-900 dark:bg-black rounded-lg border border-zinc-700 overflow-hidden">
        <textarea
          value={code}
          onChange={handleChange}
          className="w-full h-64 p-4 bg-zinc-900 dark:bg-black text-zinc-100 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="// Write your solution here..."
          spellCheck={false}
        />
      </div>
      <div className="mt-2 flex gap-2">
        <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">
          Run Tests
        </button>
        <button className="px-4 py-2 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 text-zinc-900 dark:text-zinc-100 rounded-lg text-sm font-medium transition-colors">
          Submit
        </button>
      </div>
    </div>
  );
}

