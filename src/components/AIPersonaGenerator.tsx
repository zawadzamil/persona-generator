import React, { useState } from 'react';
import { GeminiService } from '../services/gemini';

const AIPersonaGenerator: React.FC = () => {
  const [customRole, setCustomRole] = useState<string>('');
  const [generatedPersona, setGeneratedPersona] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showOutput, setShowOutput] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = async () => {
    if (!customRole.trim()) {
      setError('Please enter a role to generate a persona.');
      setShowOutput(true);
      return;
    }

    setIsLoading(true);
    setError('');
    setShowOutput(false);

    try {
      const persona = await GeminiService.generatePersona(customRole);
      setGeneratedPersona(persona);
      setShowOutput(true);
    } catch (err) {
      console.error('Error generating persona:', err);
      if (err instanceof Error && err.message.includes('API key')) {
        setError('Please add your Gemini API key to use this feature. Check the GeminiService file.');
      } else {
        setError('Sorry, something went wrong. Please try again.');
      }
      setShowOutput(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleGenerate();
    }
  };

  return (
    <section className="p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-800 border border-gray-200 dark:border-zinc-700 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg mr-4">
          2
        </div>
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Generate a New Persona with AI
        </h2>
      </div>
      
      <div className="mb-6">
        <p className="text-zinc-600 dark:text-zinc-400 mb-6 flex items-center">
          <span className="mr-2">🤖</span>
          Enter any job title or role, and AI will generate a unique persona prompt for you.
        </p>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-4 sm:space-y-0">
          <div className="flex-grow">
            <input
              type="text"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., Lead Game Designer, AI Ethics Researcher, Space Engineer..."
              className="w-full px-6 py-4 text-sm rounded-xl border-2 border-gray-300 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-4 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200 placeholder-gray-400 dark:placeholder-zinc-500 bg-white shadow-sm"
              disabled={isLoading}
            />
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none min-w-[180px]"
          >
            {isLoading ? (
              <>
                <div className="spinner"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <span>✨</span>
                <span>Generate Persona</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      {showOutput && (
        <div className="mt-8 animate-fadeIn">
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-4 flex items-center">
            <span className="mr-2">{error ? '⚠️' : '🎯'}</span>
            {error ? 'Error:' : 'Generated Persona Prompt:'}
          </p>
          <div className="bg-gradient-to-br from-gray-50 to-white dark:from-zinc-800 dark:to-zinc-700 p-6 rounded-xl border-2 border-gray-200 dark:border-zinc-600 shadow-inner">
            <blockquote className={`leading-relaxed text-sm ${
              error 
                ? 'text-red-600 dark:text-red-400' 
                : 'text-zinc-600 dark:text-zinc-400 italic'
            } bg-white dark:bg-zinc-800 p-4 rounded-lg border border-gray-200 dark:border-zinc-600`}>
              {error || generatedPersona}
            </blockquote>
          </div>
        </div>
      )}
    </section>
  );
};

export default AIPersonaGenerator;
