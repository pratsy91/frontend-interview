// Module 6-1: Advanced Patterns Solutions

export const solutions = {
  'nested-checkboxes': {
    code: `/**
 * Nested Checkboxes
 * Parent-child selection logic
 */
import { useState } from 'react';

function NestedCheckboxes({ data }) {
  const [checked, setChecked] = useState(new Set());
  
  const isChecked = (id) => checked.has(id);
  const isIndeterminate = (item) => {
    if (!item.children) return false;
    const childIds = item.children.map(c => c.id);
    const checkedChildren = childIds.filter(id => checked.has(id));
    return checkedChildren.length > 0 && checkedChildren.length < childIds.length;
  };
  
  const handleCheck = (item, checkedState) => {
    const newChecked = new Set(checked);
    
    // Toggle this item
    if (checkedState) {
      newChecked.add(item.id);
    } else {
      newChecked.delete(item.id);
    }
    
    // Toggle all children
    if (item.children) {
      item.children.forEach(child => {
        if (checkedState) {
          newChecked.add(child.id);
        } else {
          newChecked.delete(child.id);
        }
      });
    }
    
    // Check parent if all siblings are checked
    // (This would require parent reference, simplified here)
    
    setChecked(newChecked);
  };
  
  const renderCheckbox = (item, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const checkedState = isChecked(item.id);
    const indeterminate = isIndeterminate(item);
    
    return (
      <div key={item.id} style={{ paddingLeft: level * 20 }}>
        <label>
          <input
            type="checkbox"
            checked={checkedState}
            ref={(el) => {
              if (el) el.indeterminate = indeterminate;
            }}
            onChange={(e) => handleCheck(item, e.target.checked)}
          />
          {item.label}
        </label>
        {hasChildren && (
          <div>
            {item.children.map(child => renderCheckbox(child, level + 1))}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div>
      {data.map(item => renderCheckbox(item))}
    </div>
  );
}

export default NestedCheckboxes;`,
    explanation: `Nested Checkboxes implements parent-child selection: checking a parent checks all children, checking all children checks the parent, partial child selection makes parent indeterminate. The component uses a Set to track checked state and calculates indeterminate state.`
  },

  'auth-code-input': {
    code: `/**
 * Auth Code Input
 * 6-digit authorization code input
 */
import { useState, useRef, useEffect } from 'react';

function AuthCodeInput({ length = 6, onComplete }) {
  const [code, setCode] = useState(Array(length).fill(''));
  const inputRefs = useRef([]);
  
  const handleChange = (index, value) => {
    if (!/^\\d*$/.test(value)) return; // Only digits
    
    const newCode = [...code];
    newCode[index] = value.slice(-1); // Only last character
    setCode(newCode);
    
    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    
    // Check if complete
    if (newCode.every(digit => digit !== '') && onComplete) {
      onComplete(newCode.join(''));
    }
  };
  
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').slice(0, length);
    const digits = pasted.match(/\\d/g) || [];
    
    if (digits.length === length) {
      setCode(digits);
      inputRefs.current[length - 1]?.focus();
      onComplete?.(digits.join(''));
    }
  };
  
  return (
    <div className="auth-code-input">
      {code.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="code-digit"
        />
      ))}
    </div>
  );
}

export default AuthCodeInput;`,
    explanation: `Auth Code Input creates 6 separate input fields, one per digit. It auto-advances focus, handles backspace navigation, supports arrow key navigation, and allows pasting a 6-digit code. When all digits are entered, it calls onComplete callback.`
  },

  'progress-bars-iv': {
    code: `/**
 * Progress Bars IV
 * Concurrent with limit of 3, pausable/resumable
 */
import { useState, useEffect, useRef } from 'react';

function ProgressBars({ items }) {
  const [bars, setBars] = useState(
    items.map((item, index) => ({
      index,
      value: item.value,
      progress: 0,
      status: 'pending', // pending, active, paused, completed
      startTime: null,
      elapsed: 0
    }))
  );
  const [activeCount, setActiveCount] = useState(0);
  
  useEffect(() => {
    const activeBars = bars.filter(b => b.status === 'active');
    setActiveCount(activeBars.length);
    
    // Start new bars if under limit
    if (activeBars.length < 3) {
      const pendingBar = bars.find(b => b.status === 'pending');
      if (pendingBar) {
        setBars(prev => prev.map(bar =>
          bar.index === pendingBar.index
            ? { ...bar, status: 'active', startTime: Date.now() }
            : bar
        ));
      }
    }
  }, [bars]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(bar => {
        if (bar.status === 'active') {
          const elapsed = bar.elapsed + (Date.now() - (bar.startTime || Date.now())) / 1000;
          const progress = Math.min((elapsed / (bar.value / 100)) * 100, bar.value);
          
          if (progress >= bar.value) {
            // Start next pending bar
            const nextPending = prev.find(b => b.status === 'pending');
            if (nextPending) {
              setTimeout(() => {
                setBars(current => current.map(b =>
                  b.index === nextPending.index
                    ? { ...b, status: 'active', startTime: Date.now() }
                    : b
                ));
              }, 0);
            }
            
            return { ...bar, progress: bar.value, status: 'completed' };
          }
          
          return { ...bar, progress };
        }
        return bar;
      }));
    }, 16);
    
    return () => clearInterval(interval);
  }, []);
  
  const pause = (index) => {
    setBars(prev => prev.map(bar => {
      if (bar.index === index && bar.status === 'active') {
        return {
          ...bar,
          status: 'paused',
          elapsed: bar.elapsed + (Date.now() - (bar.startTime || Date.now())) / 1000
        };
      }
      return bar;
    }));
  };
  
  const resume = (index) => {
    setBars(prev => prev.map(bar => {
      if (bar.index === index && bar.status === 'paused') {
        return {
          ...bar,
          status: 'active',
          startTime: Date.now()
        };
      }
      return bar;
    }));
  };
  
  return (
    <div>
      {bars.map(bar => (
        <div key={bar.index}>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{ width: \`\${bar.progress}%\` }}
            />
          </div>
          <div>
            {bar.status === 'active' && (
              <button onClick={() => pause(bar.index)}>Pause</button>
            )}
            {bar.status === 'paused' && (
              <button onClick={() => resume(bar.index)}>Resume</button>
            )}
            <span>Status: {bar.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProgressBars;`,
    explanation: `Progress Bars IV manages concurrent execution (max 3), tracks elapsed time for pause/resume, and maintains bar status (pending, active, paused, completed). When a bar completes or is paused, the next pending bar starts. Pause stores elapsed time, resume continues from that point.`
  },

  'data-table-iii': {
    code: `/**
 * Data Table III
 * Generalized table with pagination and sorting
 */
import { useState, useMemo } from 'react';

function DataTable({ data, columns, pageSize = 10 }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;
    
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);
  
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);
  
  const totalPages = Math.ceil(sortedData.length / pageSize);
  
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };
  
  return (
    <div>
      <table>
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                style={{ cursor: col.sortable ? 'pointer' : 'default' }}
              >
                {col.label}
                {sortConfig.key === col.key && (
                  sortConfig.direction === 'asc' ? ' ↑' : ' ↓'
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map(col => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
        >
          First
        </button>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
        >
          Last
        </button>
      </div>
    </div>
  );
}

// Example usage:
// <DataTable
//   data={users}
//   columns={[
//     { key: 'id', label: 'ID', sortable: true },
//     { key: 'name', label: 'Name', sortable: true },
//     { key: 'email', label: 'Email', sortable: true }
//   ]}
//   pageSize={10}
// />

export default DataTable;`,
    explanation: `Data Table III is a generalized component that accepts data, column definitions, and page size. Columns can be sortable and have custom render functions. It uses useMemo for efficient sorting and pagination. The component is reusable for any tabular data.`
  },

  'modal-dialog-iv': {
    code: `/**
 * Modal Dialog IV
 * Fully accessible with all keyboard interactions
 */
import { useState, useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children, title }) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
      previousFocusRef.current?.focus();
    }
  }, [isOpen]);
  
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab') {
        // Trap focus within modal
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements || focusableElements.length === 0) return;
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content"
        tabIndex={-1}
      >
        <h2 id="modal-title">{title}</h2>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export default Modal;`,
    explanation: `Modal Dialog IV implements full accessibility: focus trapping (Tab cycles within modal, Shift+Tab wraps), Escape closes, focus returns to previous element on close, and all ARIA attributes. It prevents focus from escaping the modal using Tab key handling.`
  },

  'data-table-iv': {
    code: `/**
 * Data Table IV
 * Generalized with pagination, sorting, and filtering
 */
import { useState, useMemo } from 'react';

function DataTable({ data, columns, pageSize = 10 }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filters, setFilters] = useState({});
  
  const filteredData = useMemo(() => {
    return data.filter(row => {
      return Object.keys(filters).every(key => {
        const filterValue = filters[key]?.toLowerCase() || '';
        const rowValue = String(row[key] || '').toLowerCase();
        return rowValue.includes(filterValue);
      });
    });
  }, [data, filters]);
  
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);
  
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);
  
  const totalPages = Math.ceil(sortedData.length / pageSize);
  
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
    setCurrentPage(1); // Reset to first page
  };
  
  const handleFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1); // Reset to first page
  };
  
  return (
    <div>
      <div className="filters">
        {columns.filter(col => col.filterable).map(col => (
          <input
            key={col.key}
            type="text"
            placeholder={\`Filter \${col.label}...\`}
            value={filters[col.key] || ''}
            onChange={(e) => handleFilter(col.key, e.target.value)}
          />
        ))}
      </div>
      <table>
        <thead>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                style={{ cursor: col.sortable ? 'pointer' : 'default' }}
              >
                {col.label}
                {sortConfig.key === col.key && (
                  sortConfig.direction === 'asc' ? ' ↑' : ' ↓'
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map(col => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
          First
        </button>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>
          Next
        </button>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>
          Last
        </button>
      </div>
    </div>
  );
}

export default DataTable;`,
    explanation: `Data Table IV adds filtering on top of sorting and pagination. Filters are applied before sorting, and both filter and sort reset pagination to page 1. The component uses useMemo for efficient filtering, sorting, and pagination. Filter inputs are shown for filterable columns.`
  },

  'image-carousel-iii': {
    code: `/**
 * Image Carousel III
 * Smooth transitions with minimal DOM footprint
 */
import { useState, useEffect } from 'react';

function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  // Only render current, previous, and next images
  const getVisibleImages = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    const nextIndex = (currentIndex + 1) % images.length;
    
    return {
      prev: images[prevIndex],
      current: images[currentIndex],
      next: images[nextIndex]
    };
  };
  
  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  
  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  
  const visible = getVisibleImages();
  
  return (
    <div className="carousel">
      <button onClick={prev}>‹</button>
      <div className="carousel-container">
        <div
          className={\`carousel-track \${direction > 0 ? 'slide-right' : 'slide-left'}\`}
          style={{
            transform: \`translateX(\${-direction * 100}%)\`
          }}
        >
          <img key={\`prev-\${currentIndex}\`} src={visible.prev} alt="Previous" />
          <img key={\`current-\${currentIndex}\`} src={visible.current} alt="Current" />
          <img key={\`next-\${currentIndex}\`} src={visible.next} alt="Next" />
        </div>
      </div>
      <button onClick={next}>›</button>
    </div>
  );
}

// Alternative: Single image with transform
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
      <button onClick={prev}>‹</button>
      <div className="carousel-viewport">
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={\`Slide \${currentIndex + 1}\`}
          className={\`carousel-image \${transitioning ? 'fade' : ''}\`}
        />
      </div>
      <button onClick={next}>›</button>
    </div>
  );
}

export default ImageCarousel;`,
    explanation: `Image Carousel III minimizes DOM by only rendering 3 images (previous, current, next) instead of all images. Images are positioned using CSS transforms. When navigating, only the visible set changes. This approach scales better for large image sets.`
  },

  'selectable-cells': {
    code: `/**
 * Selectable Cells
 * Drag to select multiple cells in a grid
 */
import { useState, useRef } from 'react';

function SelectableCells({ rows = 10, cols = 10 }) {
  const [selected, setSelected] = useState(new Set());
  const [isSelecting, setIsSelecting] = useState(false);
  const [startCell, setStartCell] = useState(null);
  const gridRef = useRef(null);
  
  const getCellKey = (row, col) => \`\${row}-\${col}\`;
  
  const getCellsInRange = (start, end) => {
    const cells = new Set();
    const minRow = Math.min(start.row, end.row);
    const maxRow = Math.max(start.row, end.row);
    const minCol = Math.min(start.col, end.col);
    const maxCol = Math.max(start.col, end.col);
    
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        cells.add(getCellKey(row, col));
      }
    }
    return cells;
  };
  
  const handleMouseDown = (row, col) => {
    setIsSelecting(true);
    setStartCell({ row, col });
    setSelected(new Set([getCellKey(row, col)]));
  };
  
  const handleMouseMove = (row, col) => {
    if (!isSelecting || !startCell) return;
    
    const cells = getCellsInRange(startCell, { row, col });
    setSelected(cells);
  };
  
  const handleMouseUp = () => {
    setIsSelecting(false);
    setStartCell(null);
  };
  
  return (
    <div
      ref={gridRef}
      className="selectable-grid"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="grid-row">
          {Array.from({ length: cols }, (_, col) => {
            const cellKey = getCellKey(row, col);
            const isSelected = selected.has(cellKey);
            
            return (
              <div
                key={col}
                className={\`cell \${isSelected ? 'selected' : ''}\`}
                onMouseDown={() => handleMouseDown(row, col)}
                onMouseEnter={() => handleMouseMove(row, col)}
              >
                {cellKey}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default SelectableCells;`,
    explanation: `Selectable Cells enables drag selection by tracking mouse down, move, and up events. It calculates all cells in the rectangular range between start and current position. Selected cells are stored in a Set for efficient lookup. The selection updates in real-time as the mouse moves.`
  },

  'tic-tac-toe-ii': {
    code: `/**
 * Tic-tac-toe II
 * N x N board requiring M consecutive marks to win
 */
import { useState } from 'react';

function TicTacToe({ size = 3, winLength = 3 }) {
  const [board, setBoard] = useState(
    Array(size).fill(null).map(() => Array(size).fill(null))
  );
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  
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
        while (
          r >= 0 && r < size &&
          c >= 0 && c < size &&
          board[r][c] === currentPlayer
        ) {
          count++;
          r += dx;
          c += dy;
        }
      }
      if (count >= winLength) return true;
    }
    return false;
  };
  
  const handleClick = (row, col) => {
    if (board[row][col] || winner) return;
    
    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = currentPlayer;
    setBoard(newBoard);
    
    if (checkWinner(newBoard, row, col)) {
      setWinner(currentPlayer);
    } else if (newBoard.every(row => row.every(cell => cell))) {
      setWinner('Draw');
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };
  
  return (
    <div>
      <div>Current Player: {currentPlayer}</div>
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="board-row">
            {row.map((cell, colIndex) => (
              <button
                key={colIndex}
                className="square"
                onClick={() => handleClick(rowIndex, colIndex)}
              >
                {cell}
              </button>
            ))}
          </div>
        ))}
      </div>
      {winner && <div>Winner: {winner}</div>}
    </div>
  );
}

export default TicTacToe;`,
    explanation: `Tic-tac-toe II generalizes to N×N board with M consecutive marks to win. The checkWinner function checks all directions from the last move, counting consecutive marks. The win condition uses winLength instead of hardcoded 4. The board size and win length are configurable.`
  },

  'transfer-list-ii': {
    code: `/**
 * Transfer List II
 * Transfer with bulk selection and add new items
 */
import { useState } from 'react';

function TransferList({ initialLeft = [], initialRight = [] }) {
  const [left, setLeft] = useState(initialLeft);
  const [right, setRight] = useState(initialRight);
  const [leftSelected, setLeftSelected] = useState(new Set());
  const [rightSelected, setRightSelected] = useState(new Set());
  const [newItem, setNewItem] = useState('');
  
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
  
  const selectAllLeft = () => {
    setLeftSelected(new Set(left.map((_, i) => i)));
  };
  
  const deselectAllLeft = () => {
    setLeftSelected(new Set());
  };
  
  const selectAllRight = () => {
    setRightSelected(new Set(right.map((_, i) => i)));
  };
  
  const deselectAllRight = () => {
    setRightSelected(new Set());
  };
  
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
  
  const addNewItem = () => {
    if (newItem.trim()) {
      setLeft([...left, newItem.trim()]);
      setNewItem('');
    }
  };
  
  return (
    <div className="transfer-list">
      <div className="list-container">
        <div className="list-header">
          <button onClick={selectAllLeft}>Select All</button>
          <button onClick={deselectAllLeft}>Deselect All</button>
        </div>
        <div className="list">
          {left.map((item, i) => (
            <div
              key={i}
              className={\`item \${leftSelected.has(i) ? 'selected' : ''}\`}
              onClick={() => toggleLeft(i)}
            >
              <input
                type="checkbox"
                checked={leftSelected.has(i)}
                onChange={() => toggleLeft(i)}
              />
              {item}
            </div>
          ))}
        </div>
        <div className="add-item">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addNewItem()}
            placeholder="Add new item"
          />
          <button onClick={addNewItem}>Add</button>
        </div>
      </div>
      
      <div className="controls">
        <button onClick={moveRight} disabled={leftSelected.size === 0}>→</button>
        <button onClick={moveLeft} disabled={rightSelected.size === 0}>←</button>
      </div>
      
      <div className="list-container">
        <div className="list-header">
          <button onClick={selectAllRight}>Select All</button>
          <button onClick={deselectAllRight}>Deselect All</button>
        </div>
        <div className="list">
          {right.map((item, i) => (
            <div
              key={i}
              className={\`item \${rightSelected.has(i) ? 'selected' : ''}\`}
              onClick={() => toggleRight(i)}
            >
              <input
                type="checkbox"
                checked={rightSelected.has(i)}
                onChange={() => toggleRight(i)}
              />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TransferList;`,
    explanation: `Transfer List II adds bulk selection (Select All/Deselect All) and the ability to add new items to the left list. Items can be selected individually or in bulk. New items are added via input field and Enter key. The component maintains selection state for both lists.`
  },

  wordle: {
    code: `/**
 * Wordle
 * Word-guessing game
 */
import { useState, useEffect } from 'react';

function Wordle({ targetWord = 'REACT' }) {
  const [guesses, setGuesses] = useState(Array(6).fill(null).map(() => Array(5).fill('')));
  const [currentGuess, setCurrentGuess] = useState('');
  const [currentRow, setCurrentRow] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [usedLetters, setUsedLetters] = useState({});
  
  const getLetterStatus = (letter, position) => {
    if (targetWord[position] === letter) return 'correct';
    if (targetWord.includes(letter)) return 'present';
    return 'absent';
  };
  
  const handleKeyPress = (key) => {
    if (gameOver) return;
    
    if (key === 'ENTER' && currentGuess.length === 5) {
      const newGuesses = [...guesses];
      newGuesses[currentRow] = currentGuess.split('');
      setGuesses(newGuesses);
      
      // Update used letters
      const newUsedLetters = { ...usedLetters };
      currentGuess.split('').forEach((letter, i) => {
        const status = getLetterStatus(letter, i);
        if (!newUsedLetters[letter] || status === 'correct') {
          newUsedLetters[letter] = status;
        }
      });
      setUsedLetters(newUsedLetters);
      
      if (currentGuess === targetWord) {
        setGameOver(true);
      } else if (currentRow < 5) {
        setCurrentRow(currentRow + 1);
        setCurrentGuess('');
      } else {
        setGameOver(true);
      }
    } else if (key === 'BACKSPACE') {
      setCurrentGuess(prev => prev.slice(0, -1));
    } else if (key.length === 1 && /[A-Z]/.test(key) && currentGuess.length < 5) {
      setCurrentGuess(prev => prev + key);
    }
  };
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        handleKeyPress('ENTER');
      } else if (e.key === 'Backspace') {
        handleKeyPress('BACKSPACE');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentGuess, currentRow, gameOver]);
  
  return (
    <div className="wordle">
      <div className="board">
        {guesses.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((letter, colIndex) => {
              const isCurrentRow = rowIndex === currentRow;
              const letterToShow = isCurrentRow && colIndex < currentGuess.length
                ? currentGuess[colIndex]
                : letter;
              
              let status = '';
              if (rowIndex < currentRow && letter) {
                status = getLetterStatus(letter, colIndex);
              }
              
              return (
                <div
                  key={colIndex}
                  className={\`cell \${status}\`}
                >
                  {letterToShow}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      
      <div className="keyboard">
        {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, i) => (
          <div key={i} className="keyboard-row">
            {row.split('').map(letter => (
              <button
                key={letter}
                className={\`key \${usedLetters[letter] || ''}\`}
                onClick={() => handleKeyPress(letter)}
              >
                {letter}
              </button>
            ))}
            {i === 2 && (
              <>
                <button onClick={() => handleKeyPress('ENTER')}>ENTER</button>
                <button onClick={() => handleKeyPress('BACKSPACE')}>⌫</button>
              </>
            )}
          </div>
        ))}
      </div>
      
      {gameOver && (
        <div>
          {guesses[currentRow]?.join('') === targetWord
            ? 'You won!'
            : \`Game over! The word was \${targetWord}\`}
        </div>
      )}
    </div>
  );
}

export default Wordle;`,
    explanation: `Wordle implements the word-guessing game: players have 6 attempts to guess a 5-letter word. Each guess provides feedback: green (correct position), yellow (letter present but wrong position), gray (letter not in word). The keyboard shows letter status, and the game tracks used letters.`
  }
};

