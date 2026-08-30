// src/components/FormAssistant.jsx
import React, { useState } from 'react';
import { generateAccessibleContent } from '../api/claude';

export default function FormAssistant() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const data = await generateAccessibleContent(input);
      setResult(data);
    } catch (err) {
      setError("Failed to process request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-3xl font-bold mb-4 text-slate-900">Accessible AI Note Processor</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4" aria-describedby="form-instructions">
        <p id="form-instructions" className="text-sm text-slate-600">
          Enter raw notes below to generate an accessible summary and structured task list.
        </p>

        <div>
          <label htmlFor="notes-input" className="block text-sm font-medium text-slate-700 mb-1">
            Raw Notes
          </label>
          <textarea
            id="notes-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:outline-none"
            placeholder="e.g., Schedule team sync on Tuesday at 10 AM. Review sprint backlog..."
            required
            aria-required="true"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-medium rounded-lg focus:ring-4 focus:ring-blue-300 focus:outline-none disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Process Notes'}
        </button>
      </form>

      {/* Live Region for Screen Readers */}
      <div aria-live="polite" aria-atomic="true" className="mt-6">
        {error && (
          <div role="alert" className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        {result && (
          <section className="p-5 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
            <h2 className="text-xl font-semibold text-slate-800">Generated Summary</h2>
            <p className="text-slate-700">{result.summary}</p>
            
            <h3 className="text-lg font-medium text-slate-800">Action Items</h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              {result.actions.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}