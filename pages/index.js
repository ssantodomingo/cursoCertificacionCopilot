import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = { text: message };

    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setResponse(data);
  };

  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: 640, padding: 24, border: '1px solid #ddd', borderRadius: 12 }}>
        <h1>React API Endpoint</h1>
        <p>This Next.js app includes an API endpoint at <code>/api/generate</code>.</p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12, marginTop: 20 }}>
          <label htmlFor="message" style={{ fontWeight: 'bold' }}>
            Message
          </label>
          <input
            id="message"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message"
            style={{ padding: '10px 12px', fontSize: 16, borderRadius: 8, border: '1px solid #ccc' }}
          />
          <button type="submit" id="generate-button" style={{ padding: '10px 16px', fontSize: 16, borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}>
            Generate
          </button>
        </form>
        <div id="result" style={{ marginTop: 20, padding: 16, background: '#f7f7f7', borderRadius: 8 }}>
          <h2>Result</h2>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{response ? JSON.stringify(response, null, 2) : 'No response yet.'}</pre>
        </div>
      </div>
    </main>
  );
}
