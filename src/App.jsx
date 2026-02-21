import React, { useState } from 'react';
import './App.css'; 

function App() {
  const [clickCount, setClickCount] = useState(0);
  const [inputText, setInputText] = useState('');
  const [submittedText, setSubmittedText] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isHovered, setIsHovered] = useState(false);
  const [keyInfo, setKeyInfo] = useState('');
  const [messageFromChild, setMessageFromChild] = useState('');

  const handleClick = () => setClickCount(clickCount + 1);
  const handleReset = () => setClickCount(0);

  const handleChange = (e) => setInputText(e.target.value);
  const handleBlur = () => console.log('Input blurred, value:', inputText);
  const handleInputSubmit = (e) => {
    e.preventDefault();
    setSubmittedText(inputText);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${formData.name}, Email: ${formData.email}`);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const handleKeyDown = (e) => {
    setKeyInfo(`Key Down: ${e.key} (code: ${e.code})`);
    if (e.key === 'Enter') alert('Enter pressed!');
  };

  const handleChildClick = (childName) => {
    setMessageFromChild(`Button clicked from ${childName}`);
  };

  const ChildButton = ({ name }) => (
    <button className="child-btn" onClick={() => handleChildClick(name)}>
      {name}
    </button>
  );

  return (
    <div className="app-container">
      <header>
        <h1>React Event Handlers Demo</h1>
        <p>Explore common events with a clean UI</p>
      </header>

      <div className="demo-grid">
        {/* Click Demo */}
        <div className="demo-card">
          <h2>Click Events</h2>
          <div className="card-content">
            <p className="counter">You clicked <span>{clickCount}</span> times</p>
            <div className="button-group">
              <button onClick={handleClick} className="btn primary">Click Me</button>
              <button onClick={handleReset} className="btn secondary">Reset</button>
            </div>
          </div>
        </div>

        {/* Input Demo */}
        <div className="demo-card">
          <h2>Input Events</h2>
          <div className="card-content">
            <form onSubmit={handleInputSubmit}>
              <input
                type="text"
                value={inputText}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Type something..."
                className="text-input"
              />
              <button type="submit" className="btn primary">Submit</button>
            </form>
            <p className="submitted-text">Submitted: <span>{submittedText || '—'}</span></p>
          </div>
        </div>

        {/* Form Demo */}
        <div className="demo-card">
          <h2>Form Submit</h2>
          <div className="card-content">
            <form onSubmit={handleFormSubmit}>
              <input
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Name"
                className="text-input"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="Email"
                className="text-input"
              />
              <button type="submit" className="btn primary">Register</button>
            </form>
          </div>
        </div>

        {/* Hover Demo */}
        <div className="demo-card">
          <h2>Hover Events</h2>
          <div className="card-content">
            <div
              className={`hover-box ${isHovered ? 'hovered' : ''}`}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {isHovered ? 'Thanks for hovering!' : 'Hover over me'}
            </div>
          </div>
        </div>

        {/* Keyboard Demo */}
        <div className="demo-card">
          <h2>Keyboard Events</h2>
          <div className="card-content">
            <input
              type="text"
              onKeyDown={handleKeyDown}
              placeholder="Press any key"
              className="text-input"
            />
            <p className="key-info">{keyInfo || '⚡ Key info appears here'}</p>
          </div>
        </div>

        {/* Child Button Demo */}
        <div className="demo-card">
          <h2>Event via Props</h2>
          <div className="card-content">
            <div className="child-buttons">
              <ChildButton name="Child A" />
              <ChildButton name="Child B" />
            </div>
            <p className="child-message">{messageFromChild || 'Click a child button'}</p>
          </div>
        </div>
      </div>

      <footer>
        <p>Built with React · Event handlers demo</p>
      </footer>
    </div>
  );
}

export default App;