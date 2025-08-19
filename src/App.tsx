import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import PredefinedPersonas from './components/PredefinedPersonas';
import AIPersonaGenerator from './components/AIPersonaGenerator';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 text-gray-900 dark:text-gray-100 transition-all duration-500">
        <div className="p-4 md:p-8">
          <main className="w-full max-w-6xl mx-auto bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-200/50 dark:border-zinc-700/50">
            <header className="text-center mb-12 relative">
              <div className="absolute top-0 right-0">
                <ThemeToggle />
              </div>
              
              <div className="mb-6">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  AI Persona Studio
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4"></div>
                <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
                  🚀 Select a persona from our curated collection or generate your own custom AI assistant prompt with the power of AI.
                </p>
              </div>
              
              <div className="flex justify-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  <span className="text-blue-700 dark:text-blue-300">Pre-defined</span>
                </div>
                <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-green-700 dark:text-green-300">AI Generated</span>
                </div>
              </div>
            </header>

            <PredefinedPersonas />
            <AIPersonaGenerator />
            
            <footer className="text-center mt-12 pt-8 border-t border-gray-200 dark:border-zinc-700">
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                Made with ❤️ using React & Gemini AI
              </p>
            </footer>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
