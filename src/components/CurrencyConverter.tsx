import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import type { ConversionResult, ApiError } from '../types';

const API_BASE = 'http://localhost:3001/api';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('');
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `${API_BASE}/convert?amount=${amount}&to=${targetCurrency}`
      );
      const data: ConversionResult | ApiError = await response.json();

      if (!response.ok) {
        setError((data as ApiError).error);
        setResult(null);
      } else {
        setResult(data as ConversionResult);
        setError('');
      }
    } catch (err) {
      setError('Failed to convert currency. Make sure the server is running.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleConvert} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount in INR
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="0"
            step="0.01"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Convert to
          </label>
          <select
            value={targetCurrency}
            onChange={(e) => setTargetCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="USD">US Dollar (USD)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 font-medium"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Converting...
            </>
          ) : (
            <>
              Convert <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-8 shadow-lg">
          <div className="text-center">
            <div className="mb-6">
              <div className="text-sm text-green-100 mb-2">From</div>
              <div className="text-4xl font-bold">
                ₹{result.amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
              </div>
              <div className="text-green-100">INR</div>
            </div>

            <ArrowRight className="w-8 h-8 mx-auto mb-6 text-green-100" />

            <div>
              <div className="text-sm text-green-100 mb-2">To</div>
              <div className="text-4xl font-bold">
                {result.to === 'USD' ? '$' : '€'}
                {result.converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="text-green-100">{result.to}</div>
            </div>

            <div className="mt-6 pt-6 border-t border-green-400/30">
              <div className="text-sm text-green-100">
                Exchange Rate: 1 INR = {result.rate} {result.to}
              </div>
            </div>
          </div>
        </div>
      )}

      {!result && !error && !loading && (
        <div className="mt-8 text-center text-gray-500 py-12">
          <div className="text-5xl mb-4">₹</div>
          <p>Enter an amount to convert from INR</p>
        </div>
      )}
    </div>
  );
}
