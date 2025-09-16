// App.jsx
    import React, { useState } from 'react';
    import './App.css'; // For basic styling

    const Calculator = () => {
      const [input, setInput] = useState('');
      const [result, setResult] = useState('');

      const handleClick = (value) => {
        if (value === '=') {
          try {
            // Using eval for simplicity, but consider safer alternatives for production
            setResult(eval(input));
            setInput('');
          } catch (error) {
            setResult('Error');
            setInput('');
          }
        } else if (value === 'Clear') {
          setInput('');
          setResult('');
        } else {
          setInput((prev) => prev + value);
        }
      };

      return (
        <div className="calculator">
          <h2>React Calculator</h2>
          <div className="screen">
            <input type="text" readOnly value={input} placeholder="0" />
            <input type="text" readOnly value={result} placeholder="Result" />
          </div>
          <div className="button-grid">
            {/* Example buttons, extend as needed */}
            {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', 'Clear'].map((btn) => (
              <button key={btn} onClick={() => handleClick(btn)}>
                {btn}
              </button>
            ))}
          </div>
        </div>
      );
    };

    export default Calculator;