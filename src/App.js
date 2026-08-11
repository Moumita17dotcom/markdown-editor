import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { saveAs } from 'file-saver';
import './App.css';

const defaultMarkdown = `# My Markdown Editor

Welcome! Write your Markdown on the left and see the **live preview** on the right.

## Features
- Side-by-side editing & preview
- Downloadable \`README.md\`
- Dark / Light theme toggle

## Code Example
\`\`\`javascript
console.log("Hello, World!");
\`\`\`
`;

function App() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [theme, setTheme] = useState('light');

  // Download markdown content as README.md
  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    saveAs(blob, 'README.md');
  };

  // Toggle theme state
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app-container ${theme}`}>
      <header className="header">
        <h1>Markdown Editor</h1>
        <div className="controls">
          <button onClick={toggleTheme} className="btn theme-btn">
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>
          <button onClick={handleDownload} className="btn download-btn">
            Download README.md
          </button>
        </div>
      </header>

      <main className="editor-container">
        {/* Left Side: Input Area */}
        <div className="pane editor-pane">
          <h2>Editor</h2>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Type your markdown here..."
          />
        </div>

        {/* Right Side: Live Preview Area */}
        <div className="pane preview-pane">
          <h2>Live Preview</h2>
          <div className="preview-content">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;