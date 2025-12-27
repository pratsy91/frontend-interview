// Module 5-1: Interactive Components Solutions (Part 2)

export const solutions = {
  'star-rating': {
    code: `/**
 * Star Rating
 * Selectable star rating component
 */
import { useState } from 'react';

function StarRating({ maxStars = 5, onRate }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  
  const handleClick = (value) => {
    setRating(value);
    onRate?.(value);
  };
  
  return (
    <div className="star-rating">
      {Array.from({ length: maxStars }, (_, i) => {
        const value = i + 1;
        return (
          <span
            key={i}
            className={\`star \${value <= (hover || rating) ? 'filled' : ''}\`}
            onClick={() => handleClick(value)}
            onMouseEnter={() => setHover(value)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        );
      })}
      {rating > 0 && <span> ({rating} / {maxStars})</span>}
    </div>
  );
}

export default StarRating;`,
    explanation: `Star Rating tracks both the selected rating and hover state. Stars fill based on hover or rating value. Clicking a star sets the rating and calls an optional callback.`
  },

  'todo-list': {
    code: `/**
 * Todo List
 * Add and delete tasks
 */
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  
  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };
  
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };
  
  return (
    <div>
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a task"
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;`,
    explanation: `Todo List manages an array of todos with add, delete, and toggle complete functionality. Each todo has a unique ID (using timestamp). The input clears after adding, and Enter key also adds todos.`
  },

  'traffic-light': {
    code: `/**
 * Traffic Light
 * Switches between green, yellow, red in sequence
 */
import { useState, useEffect } from 'react';

function TrafficLight() {
  const [light, setLight] = useState('green');
  
  useEffect(() => {
    const intervals = {
      green: 5000,
      yellow: 2000,
      red: 5000
    };
    
    const timer = setTimeout(() => {
      if (light === 'green') {
        setLight('yellow');
      } else if (light === 'yellow') {
        setLight('red');
      } else {
        setLight('green');
      }
    }, intervals[light]);
    
    return () => clearTimeout(timer);
  }, [light]);
  
  return (
    <div className="traffic-light">
      <div className={\`light red \${light === 'red' ? 'active' : ''}\`} />
      <div className={\`light yellow \${light === 'yellow' ? 'active' : ''}\`} />
      <div className={\`light green \${light === 'green' ? 'active' : ''}\`} />
    </div>
  );
}

export default TrafficLight;`,
    explanation: `Traffic Light cycles through green (5s) → yellow (2s) → red (5s) using useEffect. Each light change sets a timeout for the next transition. The component loops indefinitely.`
  },

  'digital-clock': {
    code: `/**
 * Digital Clock
 * 7-segment style digital clock
 */
import { useState, useEffect } from 'react';

function DigitalClock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };
  
  return (
    <div className="digital-clock">
      {formatTime(time)}
    </div>
  );
}

export default DigitalClock;`,
    explanation: `Digital Clock updates every second using setInterval. It formats the time in 24-hour format with leading zeros. The component cleans up the interval on unmount.`
  },

  'tic-tac-toe': {
    code: `/**
 * Tic-tac-toe Game
 * Two-player game
 */
import { useState } from 'react';

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };
  
  const handleClick = (index) => {
    if (board[index] || calculateWinner(board)) return;
    
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };
  
  const winner = calculateWinner(board);
  const status = winner
    ? \`Winner: \${winner}\`
    : board.every(cell => cell) ? 'Draw!'
    : \`Next player: \${isXNext ? 'X' : 'O'}\`;
  
  return (
    <div>
      <div className="status">{status}</div>
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TicTacToe;`,
    explanation: `Tic-tac-toe uses a 3x3 board represented as a 9-element array. It checks for winners by testing all winning combinations. Players alternate turns, and the game prevents moves on filled squares or after a win.`
  },

  'image-carousel': {
    code: `/**
 * Image Carousel
 * Displays sequence of images
 */
import { useState } from 'react';

function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  
  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  
  return (
    <div className="carousel">
      <button onClick={prev}>‹</button>
      <img src={images[currentIndex]} alt={\`Slide \${currentIndex + 1}\`} />
      <button onClick={next}>›</button>
      <div className="indicators">
        {images.map((_, index) => (
          <span
            key={index}
            className={\`indicator \${index === currentIndex ? 'active' : ''}\`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageCarousel;`,
    explanation: `Image Carousel tracks the current image index. Navigation buttons cycle through images using modulo arithmetic to wrap around. Clickable indicators allow direct navigation to any image.`
  },

  'job-board': {
    code: `/**
 * Job Board
 * Displays job postings from Hacker News
 */
import { useState, useEffect } from 'react';

function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('https://hacker-news.firebaseio.com/v0/jobstories.json')
      .then(res => res.json())
      .then(ids => {
        const jobPromises = ids.slice(0, 10).map(id =>
          fetch(\`https://hacker-news.firebaseio.com/v0/item/\${id}.json\`)
            .then(res => res.json())
        );
        return Promise.all(jobPromises);
      })
      .then(jobs => {
        setJobs(jobs);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>Job Board</h1>
      {jobs.map(job => (
        <div key={job.id} className="job-card">
          <h3>{job.title}</h3>
          {job.url && <a href={job.url}>View Job</a>}
          <p>{new Date(job.time * 1000).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}

export default JobBoard;`,
    explanation: `Job Board fetches job story IDs from Hacker News API, then fetches details for each job. It displays the first 10 jobs with title, URL, and date. Loading state is shown while fetching.`
  },

  'stopwatch': {
    code: `/**
 * Stopwatch
 * Measures elapsed time
 */
import { useState, useEffect, useRef } from 'react';

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    } else {
      clearInterval(intervalRef.current);
    }
    
    return () => clearInterval(intervalRef.current);
  }, [running]);
  
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((ms % 1000) / 10);
    
    return \`\${String(minutes).padStart(2, '0')}:\${String(seconds).padStart(2, '0')}.\${String(centiseconds).padStart(2, '0')}\`;
  };
  
  return (
    <div>
      <div className="time">{formatTime(time)}</div>
      <button onClick={() => setRunning(!running)}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => { setTime(0); setRunning(false); }}>
        Reset
      </button>
    </div>
  );
}

export default Stopwatch;`,
    explanation: `Stopwatch tracks elapsed time in milliseconds, updating every 10ms for centisecond precision. It uses useRef to store the interval ID and properly cleans up. Time is formatted as MM:SS.CS.`
  },

  'transfer-list': {
    code: `/**
 * Transfer List
 * Transfer items between two lists
 */
import { useState } from 'react';

function TransferList({ initialLeft = [], initialRight = [] }) {
  const [left, setLeft] = useState(initialLeft);
  const [right, setRight] = useState(initialRight);
  const [leftSelected, setLeftSelected] = useState(new Set());
  const [rightSelected, setRightSelected] = useState(new Set());
  
  const moveRight = () => {
    const toMove = left.filter((_, i) => leftSelected.has(i));
    setLeft(left.filter((_, i) => !leftSelected.has(i)));
    setRight([...right, ...toMove]);
    setLeftSelected(new Set());
  };
  
  const moveLeft = () => {
    const toMove = right.filter((_, i) => rightSelected.has(i));
    setRight(right.filter((_, i) => !rightSelected.has(i)));
    setLeft([...left, ...toMove]);
    setRightSelected(new Set());
  };
  
  const toggleLeft = (index) => {
    const newSet = new Set(leftSelected);
    if (newSet.has(index)) {
      newSet.delete(index);
    } else {
      newSet.add(index);
    }
    setLeftSelected(newSet);
  };
  
  const toggleRight = (index) => {
    const newSet = new Set(rightSelected);
    if (newSet.has(index)) {
      newSet.delete(index);
    } else {
      newSet.add(index);
    }
    setRightSelected(newSet);
  };
  
  return (
    <div className="transfer-list">
      <div className="list">
        {left.map((item, i) => (
          <div
            key={i}
            className={\`item \${leftSelected.has(i) ? 'selected' : ''}\`}
            onClick={() => toggleLeft(i)}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="controls">
        <button onClick={moveRight} disabled={leftSelected.size === 0}>→</button>
        <button onClick={moveLeft} disabled={rightSelected.size === 0}>←</button>
      </div>
      <div className="list">
        {right.map((item, i) => (
          <div
            key={i}
            className={\`item \${rightSelected.has(i) ? 'selected' : ''}\`}
            onClick={() => toggleRight(i)}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransferList;`,
    explanation: `Transfer List manages two lists with selection state using Sets. Items can be selected and moved between lists. Buttons are disabled when no items are selected. Selection is toggled by clicking items.`
  }
};

