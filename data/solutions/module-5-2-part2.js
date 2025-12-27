// Module 5-2: Advanced Components Solutions (Part 2)

export const solutions = {
  'progress-bars-ii': {
    code: `/**
 * Progress Bars II
 * Fill up in sequence, one at a time
 */
import { useState, useEffect } from 'react';

function ProgressBar({ value, max = 100, delay = 0 }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= value) {
            clearInterval(interval);
            return value;
          }
          return prev + 1;
        });
      }, 20);
      
      return () => clearInterval(interval);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [value, delay]);
  
  return (
    <div className="progress-bar-container">
      <div
        className="progress-bar-fill"
        style={{ width: \`\${(progress / max) * 100}%\` }}
      />
    </div>
  );
}

function ProgressBars({ items }) {
  let cumulativeDelay = 0;
  
  return (
    <div>
      {items.map((item, index) => {
        const delay = cumulativeDelay;
        cumulativeDelay += item.duration || 2000;
        return (
          <ProgressBar
            key={index}
            value={item.value}
            delay={delay}
          />
        );
      })}
    </div>
  );
}

export default ProgressBars;`,
    explanation: `Progress Bars II fills bars sequentially by calculating cumulative delays. Each bar waits for the previous one to complete before starting. The delay is calculated based on the duration of previous bars.`
  },

  'tabs-ii': {
    code: `/**
 * Tabs II
 * Semi-accessible with ARIA roles
 */
import { useState } from 'react';

function Tabs({ items }) {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <div className="tabs">
      <div className="tabs-list" role="tablist">
        {items.map((item, index) => (
          <button
            key={index}
            id={\`tab-\${index}\`}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={\`tabpanel-\${index}\`}
            className={activeTab === index ? 'active' : ''}
            onClick={() => setActiveTab(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={index}
          id={\`tabpanel-\${index}\`}
          role="tabpanel"
          aria-labelledby={\`tab-\${index}\`}
          hidden={activeTab !== index}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export default Tabs;`,
    explanation: `Tabs II adds ARIA roles: role="tablist" on container, role="tab" on buttons, role="tabpanel" on content, aria-selected on active tab, aria-controls linking tabs to panels, and aria-labelledby linking panels to tabs.`
  },

  'tabs-iii': {
    code: `/**
 * Tabs III
 * Fully accessible with keyboard support
 */
import { useState } from 'react';

function Tabs({ items }) {
  const [activeTab, setActiveTab] = useState(0);
  
  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab((index + 1) % items.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab((index - 1 + items.length) % items.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveTab(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveTab(items.length - 1);
    }
  };
  
  return (
    <div className="tabs">
      <div className="tabs-list" role="tablist">
        {items.map((item, index) => (
          <button
            key={index}
            id={\`tab-\${index}\`}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={\`tabpanel-\${index}\`}
            tabIndex={activeTab === index ? 0 : -1}
            className={activeTab === index ? 'active' : ''}
            onClick={() => setActiveTab(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={index}
          id={\`tabpanel-\${index}\`}
          role="tabpanel"
          aria-labelledby={\`tab-\${index}\`}
          hidden={activeTab !== index}
          tabIndex={activeTab === index ? 0 : -1}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export default Tabs;`,
    explanation: `Tabs III adds keyboard navigation: Arrow keys move between tabs (with wrapping), Home/End jump to first/last tab. TabIndex management ensures only the active tab is in tab order. All interactions follow ARIA tabs pattern.`
  },

  'progress-bars-iii': {
    code: `/**
 * Progress Bars III
 * Fill concurrently, up to limit of 3
 */
import { useState, useEffect } from 'react';

function ProgressBars({ items }) {
  const [activeBars, setActiveBars] = useState([]);
  const [completed, setCompleted] = useState(new Set());
  
  useEffect(() => {
    const queue = [...items];
    let currentActive = [];
    
    const processNext = () => {
      // Remove completed bars
      currentActive = currentActive.filter(bar => !completed.has(bar.index));
      
      // Add new bars up to limit of 3
      while (currentActive.length < 3 && queue.length > 0) {
        const next = queue.shift();
        currentActive.push(next);
      }
      
      setActiveBars([...currentActive]);
      
      if (currentActive.length === 0 && queue.length === 0) {
        return; // All done
      }
    };
    
    processNext();
    const interval = setInterval(processNext, 100);
    
    return () => clearInterval(interval);
  }, [items, completed]);
  
  return (
    <div>
      {items.map((item, index) => {
        const isActive = activeBars.some(bar => bar.index === index);
        const isCompleted = completed.has(index);
        
        return (
          <ProgressBar
            key={index}
            index={index}
            value={item.value}
            isActive={isActive}
            onComplete={() => {
              setCompleted(prev => new Set([...prev, index]));
            }}
          />
        );
      })}
    </div>
  );
}

function ProgressBar({ index, value, isActive, onComplete }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= value) {
          clearInterval(interval);
          onComplete?.();
          return value;
        }
        return prev + 1;
      });
    }, 20);
    
    return () => clearInterval(interval);
  }, [isActive, value, onComplete]);
  
  return (
    <div className="progress-bar-container">
      <div
        className="progress-bar-fill"
        style={{ width: \`\${progress}%\` }}
      />
    </div>
  );
}

export default ProgressBars;`,
    explanation: `Progress Bars III manages a queue of bars and processes up to 3 concurrently. When a bar completes, it's removed from active set and the next queued bar starts. The component tracks completion state to manage the queue.`
  },

  'birth-year-histogram': {
    code: `/**
 * Birth Year Histogram
 * Fetches data and plots histogram
 */
import { useState, useEffect } from 'react';

function BirthYearHistogram() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch('https://api.example.com/birth-years')
      .then(res => res.json())
      .then(data => {
        // Group by birth year and count
        const histogram = data.reduce((acc, person) => {
          const year = person.birthYear;
          acc[year] = (acc[year] || 0) + 1;
          return acc;
        }, {});
        
        const sorted = Object.entries(histogram)
          .map(([year, count]) => ({ year: parseInt(year), count }))
          .sort((a, b) => a.year - b.year);
        
        setData(sorted);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  const maxCount = Math.max(...data.map(d => d.count));
  
  return (
    <div className="histogram">
      <h2>Birth Year Distribution</h2>
      <div className="histogram-bars">
        {data.map(({ year, count }) => (
          <div key={year} className="histogram-bar">
            <div
              className="bar-fill"
              style={{
                height: \`\${(count / maxCount) * 100}%\`
              }}
            />
            <div className="bar-label">{year}</div>
            <div className="bar-value">{count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BirthYearHistogram;`,
    explanation: `Birth Year Histogram fetches data, groups by birth year, counts occurrences, and displays as a bar chart. Bars are scaled relative to the maximum count. Each bar shows the year and count.`
  },

  'connect-four': {
    code: `/**
 * Connect Four
 * Two-player game dropping discs into grid
 */
import { useState } from 'react';

function ConnectFour({ rows = 6, cols = 7 }) {
  const [board, setBoard] = useState(Array(rows).fill(null).map(() => Array(cols).fill(null)));
  const [currentPlayer, setCurrentPlayer] = useState('red');
  const [winner, setWinner] = useState(null);
  
  const dropDisc = (col) => {
    if (winner) return;
    
    const newBoard = board.map(row => [...row]);
    for (let row = rows - 1; row >= 0; row--) {
      if (newBoard[row][col] === null) {
        newBoard[row][col] = currentPlayer;
        setBoard(newBoard);
        
        if (checkWinner(newBoard, row, col)) {
          setWinner(currentPlayer);
        } else {
          setCurrentPlayer(currentPlayer === 'red' ? 'yellow' : 'red');
        }
        break;
      }
    }
  };
  
  const checkWinner = (board, row, col) => {
    const directions = [
      [[0, 1], [0, -1]], // horizontal
      [[1, 0], [-1, 0]], // vertical
      [[1, 1], [-1, -1]], // diagonal \
      [[1, -1], [-1, 1]] // diagonal /
    ];
    
    for (let dir of directions) {
      let count = 1;
      for (let [dx, dy] of dir) {
        let r = row + dx;
        let c = col + dy;
        while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === currentPlayer) {
          count++;
          r += dx;
          c += dy;
        }
      }
      if (count >= 4) return true;
    }
    return false;
  };
  
  return (
    <div className="connect-four">
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((cell, colIndex) => (
              <div
                key={colIndex}
                className={\`cell \${cell || 'empty'}\`}
                onClick={() => dropDisc(colIndex)}
              />
            ))}
          </div>
        ))}
      </div>
      {winner && <div>Winner: {winner}</div>}
      {!winner && <div>Current Player: {currentPlayer}</div>}
    </div>
  );
}

export default ConnectFour;`,
    explanation: `Connect Four allows players to drop discs into columns. Discs fall to the lowest available row. The game checks for 4 in a row horizontally, vertically, or diagonally after each move. Players alternate turns.`
  },

  'image-carousel-ii': {
    code: `/**
 * Image Carousel II
 * Smooth transitions between images
 */
import { useState } from 'react';

function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  
  const next = () => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
      setTransitioning(false);
    }, 300);
  };
  
  const prev = () => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      setTransitioning(false);
    }, 300);
  };
  
  return (
    <div className="carousel">
      <button onClick={prev} disabled={transitioning}>‹</button>
      <div className={\`carousel-container \${transitioning ? 'transitioning' : ''}\`}>
        <img
          src={images[currentIndex]}
          alt={\`Slide \${currentIndex + 1}\`}
          className="carousel-image"
        />
      </div>
      <button onClick={next} disabled={transitioning}>›</button>
    </div>
  );
}

// CSS for smooth transition:
// .carousel-container {
//   transition: opacity 0.3s ease-in-out;
// }
// .carousel-container.transitioning {
//   opacity: 0.5;
// }

export default ImageCarousel;`,
    explanation: `Image Carousel II adds smooth transitions using CSS opacity changes. A transitioning flag prevents rapid clicking during animations. The transition state applies a CSS class that fades the image during changes.`
  },

  'pixel-art': {
    code: `/**
 * Pixel Art
 * Drawing tool for painting pixels
 */
import { useState } from 'react';

function PixelArt({ rows = 20, cols = 20 }) {
  const [grid, setGrid] = useState(
    Array(rows).fill(null).map(() => Array(cols).fill('#ffffff'))
  );
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [isDrawing, setIsDrawing] = useState(false);
  
  const handleMouseDown = (row, col) => {
    setIsDrawing(true);
    paintPixel(row, col);
  };
  
  const handleMouseEnter = (row, col) => {
    if (isDrawing) {
      paintPixel(row, col);
    }
  };
  
  const handleMouseUp = () => {
    setIsDrawing(false);
  };
  
  const paintPixel = (row, col) => {
    setGrid(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = selectedColor;
      return newGrid;
    });
  };
  
  return (
    <div>
      <div className="color-picker">
        <input
          type="color"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
        />
      </div>
      <div
        className="pixel-grid"
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {grid.map((row, rowIndex) => (
          <div key={rowIndex} className="pixel-row">
            {row.map((color, colIndex) => (
              <div
                key={colIndex}
                className="pixel"
                style={{ backgroundColor: color }}
                onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PixelArt;`,
    explanation: `Pixel Art creates a grid of pixels that can be painted by clicking or dragging. It tracks mouse state (isDrawing) to enable drag painting. Each pixel stores its color, and a color picker allows selecting the paint color.`
  },

  'signup-form': {
    code: `/**
 * Signup Form
 * Form with validation and API submission
 */
import { useState } from 'react';

function SignupForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setSubmitting(true);
    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });
      
      if (response.ok) {
        alert('Signup successful!');
      } else {
        alert('Signup failed');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      <div>
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <span className="error">{errors.confirmPassword}</span>}
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Signing up...' : 'Sign Up'}
      </button>
    </form>
  );
}

export default SignupForm;`,
    explanation: `Signup Form validates all fields: name (required), email (format), password (length), and password confirmation (match). Errors are displayed per field and cleared when user types. On valid submission, it sends data to the API.`
  },

  'undoable-counter': {
    code: `/**
 * Undoable Counter
 * Counter with undo/redo history
 */
import { useState } from 'react';

function UndoableCounter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  const increment = () => {
    const newCount = count + 1;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newCount);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCount(newCount);
  };
  
  const decrement = () => {
    const newCount = count - 1;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newCount);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCount(newCount);
  };
  
  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCount(history[newIndex]);
    }
  };
  
  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCount(history[newIndex]);
    }
  };
  
  return (
    <div>
      <div>Count: {count}</div>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={undo} disabled={historyIndex === 0}>
        Undo
      </button>
      <button onClick={redo} disabled={historyIndex === history.length - 1}>
        Redo
      </button>
    </div>
  );
}

export default UndoableCounter;`,
    explanation: `Undoable Counter maintains a history array of all count values. Each action adds to history and updates the index. Undo/redo navigate through history by changing the index. When a new action occurs after undo, it truncates future history.`
  },

  'users-database': {
    code: `/**
 * Users Database
 * Filter, create, update, and delete users
 */
import { useState } from 'react';

function UsersDatabase() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(filter.toLowerCase()) ||
    user.email.toLowerCase().includes(filter.toLowerCase())
  );
  
  const handleCreate = () => {
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email
    };
    setUsers([...users, newUser]);
    setFormData({ name: '', email: '' });
  };
  
  const handleUpdate = (id) => {
    setUsers(users.map(user =>
      user.id === id ? { ...user, ...formData } : user
    ));
    setEditingId(null);
    setFormData({ name: '', email: '' });
  };
  
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };
  
  const startEdit = (user) => {
    setEditingId(user.id);
    setFormData({ name: user.name, email: user.email });
  };
  
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Filter users..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      
      <div>
        <h3>{editingId ? 'Edit User' : 'Create User'}</h3>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <button
          onClick={() => editingId ? handleUpdate(editingId) : handleCreate()}
        >
          {editingId ? 'Update' : 'Create'}
        </button>
        {editingId && (
          <button onClick={() => { setEditingId(null); setFormData({ name: '', email: '' }); }}>
            Cancel
          </button>
        )}
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => startEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UsersDatabase;`,
    explanation: `Users Database implements CRUD operations: Create adds new users, Read displays filtered list, Update modifies existing users, Delete removes users. Filtering searches name and email. The form switches between create and edit modes.`
  },

  'whack-a-mole': {
    code: `/**
 * Whack-A-Mole
 * Arcade game hitting moles as they appear
 */
import { useState, useEffect } from 'react';

function WhackAMole({ gridSize = 3, gameDuration = 30000 }) {
  const [moles, setMoles] = useState(Array(gridSize * gridSize).fill(false));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(gameDuration / 1000);
  const [gameActive, setGameActive] = useState(true);
  
  useEffect(() => {
    if (!gameActive) return;
    
    const interval = setInterval(() => {
      setMoles(prev => {
        const newMoles = [...prev];
        const randomIndex = Math.floor(Math.random() * newMoles.length);
        newMoles[randomIndex] = true;
        
        setTimeout(() => {
          setMoles(current => {
            const updated = [...current];
            updated[randomIndex] = false;
            return updated;
          });
        }, 1000);
        
        return newMoles;
      });
    }, 1500);
    
    return () => clearInterval(interval);
  }, [gameActive]);
  
  useEffect(() => {
    if (!gameActive) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameActive]);
  
  const whack = (index) => {
    if (moles[index] && gameActive) {
      setMoles(prev => {
        const newMoles = [...prev];
        newMoles[index] = false;
        return newMoles;
      });
      setScore(prev => prev + 1);
    }
  };
  
  return (
    <div>
      <div>Score: {score} | Time: {timeLeft}s</div>
      <div className="mole-grid">
        {moles.map((hasMole, index) => (
          <div
            key={index}
            className={\`mole-hole \${hasMole ? 'has-mole' : ''}\`}
            onClick={() => whack(index)}
          >
            {hasMole && '🐹'}
          </div>
        ))}
      </div>
      {!gameActive && <div>Game Over! Final Score: {score}</div>}
    </div>
  );
}

export default WhackAMole;`,
    explanation: `Whack-A-Mole randomly spawns moles in grid cells. Moles appear for 1 second then disappear. Clicking an active mole scores a point. The game runs for a set duration with a countdown timer. Moles spawn every 1.5 seconds.`
  },

  'memory-game': {
    code: `/**
 * Memory Game
 * Match pairs of cards
 */
import { useState, useEffect } from 'react';

function MemoryGame({ pairs = 8 }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  
  useEffect(() => {
    // Create pairs of cards
    const values = Array.from({ length: pairs }, (_, i) => i + 1);
    const shuffled = [...values, ...values].sort(() => Math.random() - 0.5);
    setCards(shuffled.map((value, index) => ({ id: index, value })));
  }, [pairs]);
  
  const handleFlip = (id) => {
    if (flipped.length === 2 || matched.has(id) || flipped.includes(id)) return;
    
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);
    
    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].value === cards[second].value) {
        setMatched(prev => new Set([...prev, first, second]));
        setFlipped([]);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };
  
  const isFlipped = (id) => flipped.includes(id) || matched.has(id);
  
  return (
    <div>
      <div>Moves: {moves}</div>
      <div className="memory-grid">
        {cards.map(card => (
          <div
            key={card.id}
            className={\`card \${isFlipped(card.id) ? 'flipped' : ''}\`}
            onClick={() => handleFlip(card.id)}
          >
            {isFlipped(card.id) ? card.value : '?'}
          </div>
        ))}
      </div>
      {matched.size === cards.length && <div>You won in {moves} moves!</div>}
    </div>
  );
}

export default MemoryGame;`,
    explanation: `Memory Game creates pairs of cards, shuffles them, and displays them face down. Players flip two cards at a time. Matching pairs stay flipped, mismatched pairs flip back after 1 second. The game tracks moves and declares victory when all pairs are matched.`
  }
};

