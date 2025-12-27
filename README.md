# Frontend Interview Prep Platform

A comprehensive learning platform for frontend engineers to practice JavaScript function coding questions.

## Features

- **Organized Structure**: Questions are organized into Phases → Modules → Lessons
- **3 Phases**: Fundamentals, Intermediate, and Advanced
- **150+ Questions**: Covering JavaScript functions, React hooks, DOM manipulation, and more
- **Interactive UI**: Code editor, solution viewer, and progress tracking
- **Dark Mode Support**: Built-in dark mode support
- **Responsive Design**: Works on all device sizes

## Structure

```
app/
├── components/          # Reusable UI components
│   ├── CodeEditor.js   # Code editor for writing solutions
│   ├── ModuleCard.js   # Module display component
│   ├── Navigation.js   # Top navigation bar
│   ├── PhaseCard.js    # Phase display component
│   ├── ProgressBar.js  # Progress tracking component
│   ├── QuestionCard.js # Question card component
│   └── Solution.js     # Solution viewer component
├── phase/
│   └── [phaseId]/      # Dynamic phase pages
├── question/
│   └── [questionId]/   # Dynamic question pages
└── page.js             # Home page

data/
└── questions.js        # Question data structure
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Question Organization

### Phase 1: Fundamentals
- Module 1: Basic Functions
- Module 2: Function Prototypes
- Module 3: Array Methods
- Module 4: Object & Type Utilities
- Module 5: React Hooks Basics
- Module 6: Utility Functions

### Phase 2: Intermediate
- Module 1: Advanced Function Patterns
- Module 2: Promises & Async
- Module 3: Advanced React Hooks
- Module 4: Object & Array Manipulation
- Module 5: DOM Manipulation
- Module 6: Advanced Utilities

### Phase 3: Advanced
- Module 1: Advanced Patterns
- Module 2: Advanced DOM
- Module 3: Advanced Data Structures

## Technologies

- **Next.js 16**: React framework with App Router
- **React 19**: UI library
- **Tailwind CSS 4**: Styling
- **JavaScript**: Core language

## Future Enhancements

- [ ] Add test runner for solutions
- [ ] Implement progress tracking with localStorage
- [ ] Add user authentication
- [ ] Add solution submissions and validation
- [ ] Add hints and explanations
- [ ] Add code syntax highlighting
- [ ] Add search functionality
- [ ] Add filtering by difficulty/tags
