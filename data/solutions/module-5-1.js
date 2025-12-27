// Module 5-1: Interactive Components Solutions (Part 1)

export const solutions = {
  tabs: {
    code: `/**
 * Tabs Component
 * Displays tabs with associated content panels
 */
import { useState } from 'react';

function Tabs({ items }) {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <div className="tabs">
      <div className="tabs-list">
        {items.map((item, index) => (
          <button
            key={index}
            className={activeTab === index ? 'active' : ''}
            onClick={() => setActiveTab(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="tabs-content">
        {items[activeTab]?.content}
      </div>
    </div>
  );
}

// Example usage:
// <Tabs items={[
//   { label: 'Tab 1', content: <div>Content 1</div> },
//   { label: 'Tab 2', content: <div>Content 2</div> }
// ]} />

export default Tabs;`,
    explanation: `The Tabs component tracks the active tab index with useState. Clicking a tab button updates the active index, and only the content for the active tab is displayed.`
  },

  'data-table': {
    code: `/**
 * Data Table with Pagination
 * Displays users data with pagination
 */
import { useState } from 'react';

function DataTable({ data, itemsPerPage = 10 }) {
  const [currentPage, setCurrentPage] = useState(1);
  
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);
  
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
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
      </div>
    </div>
  );
}

export default DataTable;`,
    explanation: `Data Table implements pagination by slicing the data array based on currentPage and itemsPerPage. Navigation buttons are disabled at the first/last page. The component displays a subset of data per page.`
  },

  'dice-roller': {
    code: `/**
 * Dice Roller
 * Simulates rolling 6-sided dice
 */
import { useState } from 'react';

function DiceRoller() {
  const [dice, setDice] = useState([1, 1]);
  const [rolling, setRolling] = useState(false);
  
  const rollDice = () => {
    setRolling(true);
    setTimeout(() => {
      setDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1
      ]);
      setRolling(false);
    }, 500);
  };
  
  return (
    <div>
      <div className="dice-container">
        {dice.map((value, index) => (
          <div key={index} className={\`dice \${rolling ? 'rolling' : ''}\`}>
            {value}
          </div>
        ))}
      </div>
      <button onClick={rollDice} disabled={rolling}>
        Roll Dice
      </button>
      <p>Total: {dice[0] + dice[1]}</p>
    </div>
  );
}

export default DiceRoller;`,
    explanation: `Dice Roller generates random numbers from 1-6 for each die. It includes a rolling animation state that disables the button during the roll. The total of both dice is displayed.`
  },

  'file-explorer': {
    code: `/**
 * File Explorer
 * Tree-like hierarchical file viewer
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
    
    return (
      <div key={file.path} style={{ paddingLeft: level * 20 }}>
        <div onClick={() => hasChildren && toggle(file.path)}>
          {hasChildren && (isExpanded ? '▼' : '▶')}
          {file.type === 'file' ? '📄' : '📁'}
          {file.name}
        </div>
        {hasChildren && isExpanded && (
          <div>
            {file.children.map(child => renderFile(child, level + 1))}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="file-explorer">
      {files.map(file => renderFile(file))}
    </div>
  );
}

export default FileExplorer;`,
    explanation: `File Explorer uses a Set to track expanded folders. It recursively renders files and folders, showing expand/collapse indicators for folders. Clicking a folder toggles its expanded state.`
  },

  'like-button': {
    code: `/**
 * Like Button
 * Changes appearance based on state
 */
import { useState } from 'react';

function LikeButton({ initialLikes = 0 }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  
  const handleClick = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };
  
  return (
    <button
      className={\`like-button \${liked ? 'liked' : ''}\`}
      onClick={handleClick}
    >
      {liked ? '❤️' : '🤍'} {likes}
    </button>
  );
}

export default LikeButton;`,
    explanation: `Like Button toggles between liked and unliked states. It updates both the visual appearance (emoji/class) and the like count. The button shows different icons and styles based on the liked state.`
  },

  'modal-dialog': {
    code: `/**
 * Modal Dialog
 * Reusable modal that can be opened and closed
 */
import { useState, useEffect } from 'react';

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}

function ModalDialog() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Modal Title</h2>
        <p>Modal content goes here</p>
      </Modal>
    </div>
  );
}

export default ModalDialog;`,
    explanation: `Modal Dialog uses a portal-like pattern with overlay. It prevents body scrolling when open and closes when clicking the overlay or close button. The modal content stops event propagation to prevent closing when clicking inside.`
  }
};

