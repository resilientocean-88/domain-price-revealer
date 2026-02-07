
import React, { useState } from 'react';

interface SearchInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 md:mt-16 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Unmask Hidden Property Prices
        </h2>
        <p className="text-slate-600 text-lg max-w-xl mx-auto">
          Paste a Domain.com.au listing URL or address to see the search guide price range hidden by agents.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-slate-400">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-32 py-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-lg shadow-sm"
            placeholder="Paste URL or property address..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !query}
            className={`absolute right-2 px-6 py-2.5 rounded-xl font-bold text-white shadow-lg transition-all ${
              isLoading || !query 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <i className="fa-solid fa-spinner animate-spin"></i>
                Searching
              </span>
            ) : (
              'Reveal'
            )}
          </button>
        </div>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <span className="text-xs text-slate-500 flex-shrink-0">Try:</span>
          <button 
            type="button" 
            onClick={() => setQuery('https://www.domain.com.au/property-address-example')}
            className="text-xs text-indigo-600 font-medium whitespace-nowrap bg-indigo-50 px-2 py-1 rounded-md hover:bg-indigo-100"
          >
            Example URL
          </button>
          <button 
            type="button" 
            onClick={() => setQuery('123 George St, Sydney NSW 2000')}
            className="text-xs text-indigo-600 font-medium whitespace-nowrap bg-indigo-50 px-2 py-1 rounded-md hover:bg-indigo-100"
          >
            Example Address
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchInput;
