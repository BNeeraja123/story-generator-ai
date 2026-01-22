import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setStory('');
    setError('');

    try {
      const res = await fetch('http://localhost:3000/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();

      if (res.ok && data.story) {
        setStory(data.story);
      } else {
        setError(data.error || 'Something went wrong.');
      }

    } catch (err) {
      console.error(err);
      setError('Failed to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-container">
      <div className="card">
        <h1>✨ AI Story Generator</h1>
        
        <textarea
          placeholder="What should the story be about? (e.g. A cyberpunk detective in Tokyo...)"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? '✨ Writing Magic...' : 'Generate Story'}
        </button>

        {/* Error Message */}
        {error && <div className="error-box">⚠️ {error}</div>}

        {/* Story Output */}
        {story && (
          <div className="story-box">
            {/* This converts the AI asterisks into real formatting */}
            <ReactMarkdown>{story}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;