
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchInput from './components/SearchInput';
import PropertyCard from './components/PropertyCard';
import { PropertyResult } from './types';
import { revealPrice } from './services/geminiService';

const App: React.FC = () => {
  const [result, setResult] = useState<PropertyResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<PropertyResult[]>([]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('property_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history when it changes
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('property_history', JSON.stringify(history.slice(0, 5)));
    }
  }, [history]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await revealPrice(query);
      setResult(data);
      setHistory(prev => [data, ...prev].slice(0, 5));
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pb-24">
        {/* Hero & Search */}
        <div className="bg-gradient-to-b from-white to-slate-50 border-b border-slate-200 py-12">
          <SearchInput onSearch={handleSearch} isLoading={isLoading} />
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="w-full max-w-3xl mx-auto mt-12 px-4 animate-pulse">
            <div className="h-48 bg-slate-200 rounded-3xl mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded w-1/2"></div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="w-full max-w-3xl mx-auto mt-8 px-4">
            <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600">
              <i className="fa-solid fa-circle-exclamation text-xl"></i>
              <p className="font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Result Card */}
        {result && <PropertyCard result={result} />}

        {/* Recent History */}
        {!isLoading && !result && history.length > 0 && (
          <div className="w-full max-w-3xl mx-auto mt-12 px-4">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 px-2">Recent Checks</h4>
            <div className="grid gap-4">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setResult(item)}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-2xl hover:border-indigo-300 hover:shadow-md transition-all text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 p-3 rounded-xl text-slate-400">
                      <i className="fa-solid fa-clock-rotate-left"></i>
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 truncate max-w-[200px] md:max-w-md">{item.address}</h5>
                      <p className="text-indigo-600 text-sm font-semibold">{item.revealedPrice}</p>
                    </div>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300"></i>
                </button>
              ))}
            </div>
            <button 
              onClick={() => {
                setHistory([]);
                localStorage.removeItem('property_history');
              }}
              className="mt-6 text-slate-400 hover:text-red-500 text-xs font-medium flex items-center gap-1 mx-auto"
            >
              <i className="fa-solid fa-trash-can"></i>
              Clear History
            </button>
          </div>
        )}

        {/* Landing Content if Empty */}
        {!isLoading && !result && history.length === 0 && (
          <div className="w-full max-w-3xl mx-auto mt-16 px-4 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <i className="fa-solid fa-bolt"></i>
              </div>
              <h5 className="font-bold text-slate-900 mb-2">Instant Reveal</h5>
              <p className="text-slate-500 text-sm leading-relaxed">We scan indexed metadata to find the exact price filters agents use behind the scenes.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <i className="fa-solid fa-brain"></i>
              </div>
              <h5 className="font-bold text-slate-900 mb-2">AI Analysis</h5>
              <p className="text-slate-500 text-sm leading-relaxed">Gemini evaluates local sales and property data to verify the revealed price range accuracy.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <h5 className="font-bold text-slate-900 mb-2">Beat the System</h5>
              <p className="text-slate-500 text-sm leading-relaxed">No more "Contact Agent" guessing games. Get the data you need to negotiate better.</p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 p-1.5 rounded">
              <i className="fa-solid fa-house-chimney-crack text-white text-sm"></i>
            </div>
            <span className="text-white font-bold">DomainRevealer</span>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">API Status</a>
          </div>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} DomainRevealer. Not affiliated with Domain Group.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
