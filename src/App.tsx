import { useState } from 'react';
import { Cloud, DollarSign, Sparkles } from 'lucide-react';
import Weather from './components/Weather';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';

type Tab = 'weather' | 'currency' | 'quotes';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('weather');

  const tabs = [
    { id: 'weather' as Tab, label: 'Weather', icon: Cloud },
    { id: 'currency' as Tab, label: 'Currency', icon: DollarSign },
    { id: 'quotes' as Tab, label: 'Quotes', icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-3">
            InfoHub
          </h1>
          <p className="text-slate-600 text-lg">
            Your all-in-one utility dashboard
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="border-b border-gray-200">
              <nav className="flex">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 px-6 py-4 text-center transition-all duration-200 flex items-center justify-center gap-2 font-medium ${
                        isActive
                          ? 'text-slate-800 bg-slate-50 border-b-2 border-slate-800'
                          : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-6 md:p-10">
              {activeTab === 'weather' && <Weather />}
              {activeTab === 'currency' && <CurrencyConverter />}
              {activeTab === 'quotes' && <QuoteGenerator />}
            </div>
          </div>

          <footer className="text-center mt-8 text-slate-500 text-sm">
            <p>Built for ByteXL Coding Challenge</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
