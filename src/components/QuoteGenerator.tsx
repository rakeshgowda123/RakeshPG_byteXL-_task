import { useState } from 'react';
import { Sparkles, Loader2, RefreshCw } from 'lucide-react';
import type { Quote, ApiError } from '../types';

const API_BASE = 'http://localhost:3001/api';

export default function QuoteGenerator() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE}/quote`);
      const data: Quote | ApiError = await response.json();

      if (!response.ok) {
        setError((data as ApiError).error);
        setQuote(null);
      } else {
        setQuote(data as Quote);
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch quote. Make sure the server is running.');
      setQuote(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <button
          onClick={fetchQuote}
          disabled={loading}
          className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-xl hover:from-orange-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95 font-medium text-lg shadow-lg flex items-center gap-3 mx-auto"
        >
          {loading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Loading...
            </>
          ) : quote ? (
            <>
              <RefreshCw className="w-6 h-6" />
              Get Another Quote
            </>
          ) : (
            <>
              <Sparkles className="w-6 h-6" />
              Get Inspired
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 mb-6">
          {error}
        </div>
      )}

      {quote && (
        <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-8 md:p-12 shadow-lg border border-orange-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 text-9xl text-orange-200/30 font-serif leading-none">
            "
          </div>

          <div className="relative z-10">
            <p className="text-2xl md:text-3xl text-gray-800 font-medium leading-relaxed mb-6 italic">
              {quote.text}
            </p>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
              <div className="text-lg text-gray-600 font-medium">— {quote.author}</div>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-300 to-transparent"></div>
            </div>
          </div>

          <div className="absolute bottom-0 right-0 text-9xl text-orange-200/30 font-serif leading-none transform rotate-180">
            "
          </div>
        </div>
      )}

      {!quote && !error && !loading && (
        <div className="text-center text-gray-500 py-16">
          <Sparkles className="w-20 h-20 mx-auto mb-6 text-gray-300" />
          <p className="text-xl">Click the button to get a motivational quote</p>
          <p className="text-sm mt-2">Start your day with some inspiration!</p>
        </div>
      )}
    </div>
  );
}
