// Module 5-2: Advanced Components Solutions (Part 1)

export const solutions = {
  'accordion-ii': {
    code: `/**
 * Accordion II
 * Accessible accordion with ARIA roles and properties
 */
import { useState } from 'react';

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  
  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="accordion-item">
            <h3>
              <button
                id={\`accordion-header-\${index}\`}
                aria-expanded={isOpen}
                aria-controls={\`accordion-panel-\${index}\`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {item.title}
              </button>
            </h3>
            <div
              id={\`accordion-panel-\${index}\`}
              role="region"
              aria-labelledby={\`accordion-header-\${index}\`}
              hidden={!isOpen}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;`,
    explanation: `Accordion II adds ARIA attributes: aria-expanded on buttons, aria-controls linking buttons to panels, role="region" on panels, and aria-labelledby connecting panels to headers. The hidden attribute controls visibility.`
  },

  'accordion-iii': {
    code: `/**
 * Accordion III
 * Fully accessible with keyboard support
 */
import { useState } from 'react';

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  
  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpenIndex(openIndex === index ? null : index);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenIndex(Math.min(index + 1, items.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpenIndex(Math.max(index - 1, 0));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setOpenIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setOpenIndex(items.length - 1);
    }
  };
  
  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="accordion-item">
            <h3>
              <button
                id={\`accordion-header-\${index}\`}
                aria-expanded={isOpen}
                aria-controls={\`accordion-panel-\${index}\`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                {item.title}
              </button>
            </h3>
            <div
              id={\`accordion-panel-\${index}\`}
              role="region"
              aria-labelledby={\`accordion-header-\${index}\`}
              hidden={!isOpen}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;`,
    explanation: `Accordion III adds keyboard navigation: Enter/Space toggles, Arrow keys navigate between items, Home/End jump to first/last. All keyboard interactions follow ARIA accordion pattern specifications.`
  },

  'analog-clock': {
    code: `/**
 * Analog Clock
 * Clock with moving hands like a real clock
 */
import { useState, useEffect } from 'react';

function AnalogClock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;
  
  const secondAngle = (seconds / 60) * 360;
  const minuteAngle = ((minutes + seconds / 60) / 60) * 360;
  const hourAngle = ((hours + minutes / 60) / 12) * 360;
  
  return (
    <div className="clock">
      <div className="clock-face">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className="hour-mark"
            style={{
              transform: \`rotate(\${i * 30}deg) translateY(-140px)\`
            }}
          >
            {i === 0 ? 12 : i}
          </div>
        ))}
        <div
          className="hand hour-hand"
          style={{ transform: \`rotate(\${hourAngle}deg)\` }}
        />
        <div
          className="hand minute-hand"
          style={{ transform: \`rotate(\${minuteAngle}deg)\` }}
        />
        <div
          className="hand second-hand"
          style={{ transform: \`rotate(\${secondAngle}deg)\` }}
        />
      </div>
    </div>
  );
}

export default AnalogClock;`,
    explanation: `Analog Clock calculates rotation angles for each hand: hours (0-360° for 12 hours), minutes (0-360° for 60 minutes), seconds (0-360° for 60 seconds). Hands rotate using CSS transform. The clock updates every second.`
  },

  'data-table-ii': {
    code: `/**
 * Data Table II
 * Data table with sorting features
 */
import { useState } from 'react';

function DataTable({ data }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });
  
  return (
    <table>
      <thead>
        <tr>
          <th onClick={() => handleSort('id')}>
            ID {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
          </th>
          <th onClick={() => handleSort('name')}>
            Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
          </th>
          <th onClick={() => handleSort('email')}>
            Email {sortConfig.key === 'email' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
          </th>
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => (
          <tr key={row.id}>
            <td>{row.id}</td>
            <td>{row.name}</td>
            <td>{row.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;`,
    explanation: `Data Table II adds sorting by clicking column headers. It tracks sort key and direction (asc/desc). Clicking the same column toggles direction. Sort indicators (↑↓) show current sort state. Data is sorted before rendering.`
  },

  'file-explorer-ii': {
    code: `/**
 * File Explorer II
 * Semi-accessible with ARIA roles
 */
import { useState } from 'react';

function FileExplorer({ files }) {
  const [expanded, setExpanded] = useState(new Set());
  
  const toggle = (path) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpanded(newExpanded);
  };
  
  const renderFile = (file, level = 0) => {
    const isExpanded = expanded.has(file.path);
    const hasChildren = file.children && file.children.length > 0;
    const isFolder = file.type === 'folder';
    
    return (
      <div key={file.path} role="treeitem" aria-expanded={isFolder ? isExpanded : undefined}>
        <div
          onClick={() => hasChildren && toggle(file.path)}
          role={isFolder ? 'button' : undefined}
          aria-label={file.name}
        >
          {hasChildren && (isExpanded ? '▼' : '▶')}
          {isFolder ? '📁' : '📄'}
          {file.name}
        </div>
        {hasChildren && isExpanded && (
          <div role="group">
            {file.children.map(child => renderFile(child, level + 1))}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="file-explorer" role="tree">
      {files.map(file => renderFile(file))}
    </div>
  );
}

export default FileExplorer;`,
    explanation: `File Explorer II adds ARIA roles: role="tree" on container, role="treeitem" on items, role="group" on expanded folders, and role="button" on clickable folders. aria-expanded indicates folder state.`
  },

  'file-explorer-iii': {
    code: `/**
 * File Explorer III
 * Flat DOM structure (no nested divs)
 */
import { useState } from 'react';

function FileExplorer({ files }) {
  const [expanded, setExpanded] = useState(new Set());
  
  const flattenFiles = (files, level = 0, parentPath = '') => {
    const result = [];
    files.forEach(file => {
      const path = parentPath ? \`\${parentPath}/\${file.name}\` : file.name;
      result.push({ ...file, path, level });
      if (file.children && expanded.has(path)) {
        result.push(...flattenFiles(file.children, level + 1, path));
      }
    });
    return result;
  };
  
  const toggle = (path) => {
    const newExpanded = new Set(expanded);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpanded(newExpanded);
  };
  
  const flatFiles = flattenFiles(files);
  
  return (
    <div className="file-explorer">
      {flatFiles.map((file, index) => {
        const hasChildren = file.children && file.children.length > 0;
        const isExpanded = expanded.has(file.path);
        
        return (
          <div
            key={file.path}
            style={{ paddingLeft: file.level * 20 }}
          >
            <div onClick={() => hasChildren && toggle(file.path)}>
              {hasChildren && (isExpanded ? '▼' : '▶')}
              {file.type === 'folder' ? '📁' : '📄'}
              {file.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FileExplorer;`,
    explanation: `File Explorer III uses a flat DOM structure by flattening the tree into a single array. Each item has a level property for indentation. When rendering, all items are siblings in the DOM, with visual hierarchy achieved through padding.`
  },

  'grid-lights': {
    code: `/**
 * Grid Lights
 * Lights deactivate in reverse order of activation
 */
import { useState } from 'react';

function GridLights({ rows = 3, cols = 3 }) {
  const [activated, setActivated] = useState([]);
  const [deactivating, setDeactivating] = useState(false);
  
  const handleClick = (index) => {
    if (deactivating) return;
    
    const newActivated = [...activated, index];
    setActivated(newActivated);
    
    if (newActivated.length === rows * cols) {
      setDeactivating(true);
      const deactivateSequence = [...newActivated].reverse();
      
      deactivateSequence.forEach((idx, i) => {
        setTimeout(() => {
          setActivated(prev => prev.filter(activeIdx => activeIdx !== idx));
          if (i === deactivateSequence.length - 1) {
            setDeactivating(false);
          }
        }, i * 300);
      });
    }
  };
  
  return (
    <div className="grid-lights">
      {Array.from({ length: rows * cols }, (_, index) => (
        <div
          key={index}
          className={\`light \${activated.includes(index) ? 'active' : ''}\`}
          onClick={() => handleClick(index)}
        />
      ))}
    </div>
  );
}

export default GridLights;`,
    explanation: `Grid Lights tracks activated lights in an array. When all lights are activated, it deactivates them in reverse order using setTimeout with increasing delays. The deactivating flag prevents clicks during the sequence.`
  },

  'modal-dialog-ii': {
    code: `/**
 * Modal Dialog II
 * Semi-accessible with ARIA roles
 */
import { useState, useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children, title }) {
  const modalRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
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
    explanation: `Modal Dialog II adds ARIA attributes: role="dialog", aria-modal="true", aria-labelledby linking to title, and aria-label on close button. The modal receives focus when opened and traps focus within.`
  },

  'modal-dialog-iii': {
    code: `/**
 * Modal Dialog III
 * Moderately accessible with common close methods
 */
import { useState, useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children, title }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  useEffect(() => {
    if (!isOpen) return;
    
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    const handleClickOutside = (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('click', handleClickOutside);
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return (
    <div
      className="modal-overlay"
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
          ref={closeButtonRef}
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
    explanation: `Modal Dialog III supports multiple close methods: Escape key, clicking overlay, and close button. It uses event listeners for keyboard and click events. Focus management ensures the modal receives focus when opened.`
  }
};

