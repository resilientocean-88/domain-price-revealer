
import React from 'react';
import { PropertyResult } from '../types';

interface PropertyCardProps {
  result: PropertyResult;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ result }) => {
  return (
    <div className="w-full max-w-3xl mx-auto mt-12 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-indigo-600 p-6 text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-indigo-100 text-sm font-medium uppercase tracking-wider mb-1">
              Revealed Search Guide
            </p>
            <h3 className="text-3xl font-bold">{result.revealedPrice}</h3>
          </div>
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <i className="fa-solid fa-tags text-xl"></i>
          </div>
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex flex-col gap-6">
          <section>
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Analysis Details</h4>
            <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
              {result.description}
            </div>
          </section>

          <section className="pt-6 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Grounding Sources</h4>
            <div className="flex flex-wrap gap-2">
              {result.sourceUrls.length > 0 ? (
                result.sourceUrls.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-indigo-600 hover:border-indigo-300 transition-colors"
                  >
                    <i className="fa-solid fa-link"></i>
                    <span className="max-w-[150px] truncate">{source.title}</span>
                  </a>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic">No direct web sources identified.</p>
              )}
            </div>
          </section>
          
          <div className="flex justify-between items-center pt-6 mt-4 border-t border-slate-100">
            <div className="text-xs text-slate-400">
              Revealed at {new Date(result.timestamp).toLocaleString()}
            </div>
            <button 
              onClick={() => window.print()}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-bold flex items-center gap-2"
            >
              <i className="fa-solid fa-print"></i>
              Save Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
