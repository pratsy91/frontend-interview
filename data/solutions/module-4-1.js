// Module 4-1: Basic Components Solutions

export const solutions = {
  counter: {
    code: `/**
 * Counter
 * Simple counter that increments on button click
 */
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// Alternative with decrement
function Counter() {
  const [count, setCount] = useState(0);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;`,
    explanation: `The Counter component uses useState to manage the count state. Clicking the button calls setCount to increment the value. This is the most basic React component pattern for interactive UI.`
  },

  accordion: {
    code: `/**
 * Accordion
 * Vertically stacked sections with collapsible content
 */
import { useState } from 'react';

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  
  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={index} className="accordion-item">
          <button
            className="accordion-header"
            onClick={() => handleToggle(index)}
          >
            {item.title}
            <span>{openIndex === index ? '−' : '+'}</span>
          </button>
          {openIndex === index && (
            <div className="accordion-content">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Example usage:
// <Accordion items={[
//   { title: 'Section 1', content: 'Content 1' },
//   { title: 'Section 2', content: 'Content 2' }
// ]} />

export default Accordion;`,
    explanation: `The Accordion component tracks which section is open using openIndex state. Clicking a header toggles that section open/closed. Only one section is open at a time (single accordion behavior).`
  },

  'contact-form': {
    code: `/**
 * Contact Form
 * Form that submits user feedback to backend API
 */
import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('Success!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('Error submitting form');
      }
    } catch (error) {
      setStatus('Error: ' + error.message);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
        required
      />
      <button type="submit">Submit</button>
      {status && <p>{status}</p>}
    </form>
  );
}

export default ContactForm;`,
    explanation: `The Contact Form uses controlled inputs with useState. On submit, it sends a POST request to the API endpoint. It handles loading states and success/error messages. Form validation is handled by HTML5 required attributes.`
  },

  'holy-grail': {
    code: `/**
 * Holy Grail Layout
 * Header, 3 columns (sidebar, main, aside), and footer
 */
function HolyGrail() {
  return (
    <div className="holy-grail">
      <header className="header">Header</header>
      <div className="container">
        <aside className="sidebar">Sidebar</aside>
        <main className="main">Main Content</main>
        <aside className="aside">Aside</aside>
      </div>
      <footer className="footer">Footer</footer>
    </div>
  );
}

// CSS (using Flexbox):
// .holy-grail {
//   display: flex;
//   flex-direction: column;
//   min-height: 100vh;
// }
// .container {
//   display: flex;
//   flex: 1;
// }
// .sidebar { flex: 0 0 200px; }
// .main { flex: 1; }
// .aside { flex: 0 0 200px; }

// CSS Grid alternative:
// .holy-grail {
//   display: grid;
//   grid-template-rows: auto 1fr auto;
//   grid-template-columns: 200px 1fr 200px;
//   min-height: 100vh;
// }
// .header { grid-column: 1 / -1; }
// .footer { grid-column: 1 / -1; }

export default HolyGrail;`,
    explanation: `The Holy Grail layout uses CSS Flexbox or Grid to create a classic layout with header, three-column body (sidebar, main, aside), and footer. Flexbox approach uses flex-direction column for vertical layout and flex row for horizontal columns.`
  },

  'progress-bars': {
    code: `/**
 * Progress Bars
 * List of progress bars that fill gradually when added
 */
import { useState, useEffect } from 'react';

function ProgressBar({ value, max = 100 }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= value) {
          clearInterval(timer);
          return value;
        }
        return prev + 1;
      });
    }, 20);
    
    return () => clearInterval(timer);
  }, [value]);
  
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
  return (
    <div>
      {items.map((item, index) => (
        <ProgressBar key={index} value={item.value} />
      ))}
    </div>
  );
}

// Example usage:
// <ProgressBars items={[
//   { value: 75 },
//   { value: 50 },
//   { value: 90 }
// ]} />

export default ProgressBars;`,
    explanation: `Each ProgressBar animates from 0 to its target value using useEffect and setInterval. When a bar is added, the animation starts automatically. The progress is displayed as a percentage width of the container.`
  },

  'mortgage-calculator': {
    code: `/**
 * Mortgage Calculator
 * Calculates monthly mortgage payment
 */
import { useState } from 'react';

function MortgageCalculator() {
  const [principal, setPrincipal] = useState(300000);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(30);
  
  const calculateMonthlyPayment = () => {
    const monthlyRate = rate / 100 / 12;
    const numPayments = years * 12;
    
    if (monthlyRate === 0) {
      return principal / numPayments;
    }
    
    const monthlyPayment =
      principal *
      (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    
    return monthlyPayment;
  };
  
  const monthlyPayment = calculateMonthlyPayment();
  
  return (
    <div>
      <div>
        <label>Loan Amount:</label>
        <input
          type="number"
          value={principal}
          onChange={(e) => setPrincipal(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Annual Interest Rate (%):</label>
        <input
          type="number"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Loan Term (years):</label>
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
        />
      </div>
      <div>
        <h3>Monthly Payment: {monthlyPayment.toFixed(2)}</h3>
      </div>
    </div>
  );
}

export default MortgageCalculator;`,
    explanation: `The Mortgage Calculator uses the standard mortgage formula: M = P[r(1+r)^n] / [(1+r)^n - 1]. It takes principal, annual interest rate, and loan term as inputs, converts to monthly values, and calculates the monthly payment.`
  },

  'flight-booker': {
    code: `/**
 * Flight Booker
 * Books a flight for specified dates
 */
import { useState } from 'react';

function FlightBooker() {
  const [tripType, setTripType] = useState('one-way');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const booking = {
      type: tripType,
      departure: departureDate,
      ...(tripType === 'round-trip' && { return: returnDate })
    };
    console.log('Booking:', booking);
    // Submit to API
  };
  
  const today = new Date().toISOString().split('T')[0];
  
  return (
    <form onSubmit={handleSubmit}>
      <select
        value={tripType}
        onChange={(e) => setTripType(e.target.value)}
      >
        <option value="one-way">One-way</option>
        <option value="round-trip">Round-trip</option>
      </select>
      
      <input
        type="date"
        value={departureDate}
        onChange={(e) => setDepartureDate(e.target.value)}
        min={today}
        required
      />
      
      {tripType === 'round-trip' && (
        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          min={departureDate || today}
          required
        />
      )}
      
      <button type="submit">Book</button>
    </form>
  );
}

export default FlightBooker;`,
    explanation: `Flight Booker allows selecting one-way or round-trip flights. The return date field only appears for round-trip and must be after the departure date. Date inputs use min attribute for validation.`
  },

  'generate-table': {
    code: `/**
 * Generate Table
 * Generates a table of numbers given rows and columns
 */
import { useState } from 'react';

function GenerateTable() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  
  const generateTable = () => {
    const table = [];
    let num = 1;
    
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        row.push(num++);
      }
      table.push(row);
    }
    
    return table;
  };
  
  return (
    <div>
      <div>
        <label>Rows:</label>
        <input
          type="number"
          value={rows}
          onChange={(e) => setRows(Number(e.target.value))}
          min="1"
        />
      </div>
      <div>
        <label>Columns:</label>
        <input
          type="number"
          value={cols}
          onChange={(e) => setCols(Number(e.target.value))}
          min="1"
        />
      </div>
      <table>
        <tbody>
          {generateTable().map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default GenerateTable;`,
    explanation: `Generate Table creates a table with sequential numbers based on user-specified rows and columns. The table regenerates whenever rows or columns change. Numbers increment from 1 to rows × cols.`
  },

  'progress-bar': {
    code: `/**
 * Progress Bar
 * Shows percentage completion of an operation
 */
import { useState, useEffect } from 'react';

function ProgressBar({ percentage = 0, duration = 2000 }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * percentage, percentage);
      setProgress(newProgress);
      
      if (newProgress >= percentage) {
        clearInterval(interval);
      }
    }, 16); // ~60fps
    
    return () => clearInterval(interval);
  }, [percentage, duration]);
  
  return (
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ width: \`\${progress}%\` }}
      />
      <span className="progress-text">{Math.round(progress)}%</span>
    </div>
  );
}

// Example usage:
// <ProgressBar percentage={75} duration={3000} />

export default ProgressBar;`,
    explanation: `Progress Bar animates from 0 to the target percentage over a specified duration. It uses requestAnimationFrame-like timing (16ms intervals) for smooth animation. The percentage is displayed both visually and as text.`
  },

  'temperature-converter': {
    code: `/**
 * Temperature Converter
 * Converts between Celsius and Fahrenheit
 */
import { useState } from 'react';

function TemperatureConverter() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  
  const handleCelsiusChange = (value) => {
    setCelsius(value);
    if (value === '') {
      setFahrenheit('');
    } else {
      setFahrenheit(((parseFloat(value) * 9) / 5 + 32).toFixed(2));
    }
  };
  
  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    if (value === '') {
      setCelsius('');
    } else {
      setCelsius((((parseFloat(value) - 32) * 5) / 9).toFixed(2));
    }
  };
  
  return (
    <div>
      <div>
        <label>Celsius:</label>
        <input
          type="number"
          value={celsius}
          onChange={(e) => handleCelsiusChange(e.target.value)}
          placeholder="0"
        />
      </div>
      <div>
        <label>Fahrenheit:</label>
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => handleFahrenheitChange(e.target.value)}
          placeholder="32"
        />
      </div>
    </div>
  );
}

export default TemperatureConverter;`,
    explanation: `Temperature Converter uses bidirectional conversion formulas: F = (C × 9/5) + 32 and C = (F - 32) × 5/9. When one input changes, the other updates automatically. Empty input clears both fields.`
  },

  tweet: {
    code: `/**
 * Tweet Component
 * Resembles a Twitter tweet
 */
function Tweet({ author, handle, time, content, likes, retweets, replies }) {
  return (
    <div className="tweet">
      <div className="tweet-header">
        <div className="tweet-avatar">
          <img src={author.avatar} alt={author.name} />
        </div>
        <div className="tweet-info">
          <span className="tweet-name">{author.name}</span>
          <span className="tweet-handle">@{handle}</span>
          <span className="tweet-time">{time}</span>
        </div>
      </div>
      <div className="tweet-content">{content}</div>
      <div className="tweet-actions">
        <button>{replies} Reply</button>
        <button>{retweets} Retweet</button>
        <button>{likes} Like</button>
      </div>
    </div>
  );
}

// Example usage:
// <Tweet
//   author={{ name: 'John Doe', avatar: '/avatar.jpg' }}
//   handle="johndoe"
//   time="2h"
//   content="This is a tweet!"
//   likes={42}
//   retweets={10}
//   replies={5}
// />

export default Tweet;`,
    explanation: `The Tweet component displays a Twitter-like tweet with author info, content, and engagement metrics. It uses semantic HTML structure with appropriate styling classes. The component is reusable with props for all tweet data.`
  }
};

