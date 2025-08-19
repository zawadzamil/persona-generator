import React, { useState } from 'react';
import { personaData } from '../data/personas';

const PredefinedPersonas: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [showOutput, setShowOutput] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<string>('Copy to Clipboard');

  const domains = Object.keys(personaData);
  const roles = selectedDomain ? Object.keys(personaData[selectedDomain]) : [];
  const personaPrompt = selectedDomain && selectedRole ? personaData[selectedDomain][selectedRole] : '';

  const handleDomainChange = (domain: string) => {
    setSelectedDomain(domain);
    setSelectedRole('');
    setShowOutput(false);
  };

  const handleRoleChange = (role: string) => {
    setSelectedRole(role);
    setShowOutput(true);
  };

  const handleCopy = async () => {
    if (personaPrompt) {
      try {
        await navigator.clipboard.writeText(personaPrompt);
        setCopyStatus('Copied! ✨');
        setTimeout(() => setCopyStatus('Copy to Clipboard'), 2000);
      } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = personaPrompt;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopyStatus('Copied! ✨');
        setTimeout(() => setCopyStatus('Copy to Clipboard'), 2000);
      }
    }
  };

  return (
    <section className="mb-10 p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-800 border border-gray-200 dark:border-zinc-700 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mr-4">
          1
        </div>
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
          Explore Pre-defined Personas
        </h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label htmlFor="domain-select" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
              🏢 Select a Domain
            </label>
            <select
              id="domain-select"
              value={selectedDomain}
              onChange={(e) => handleDomainChange(e.target.value)}
              className="block w-full pl-4 pr-10 py-4 text-sm rounded-xl border-2 border-gray-300 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 hover:border-gray-400 dark:hover:border-zinc-500 bg-white shadow-sm"
            >
              <option value="" disabled>Choose a domain...</option>
              {domains.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="role-select" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
              👤 Select a Role
            </label>
            <select
              id="role-select"
              value={selectedRole}
              onChange={(e) => handleRoleChange(e.target.value)}
              disabled={!selectedDomain}
              className="block w-full pl-4 pr-10 py-4 text-sm rounded-xl border-2 border-gray-300 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 hover:border-gray-400 dark:hover:border-zinc-500 bg-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="" disabled>Choose a role...</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className={`transition-all duration-500 ${showOutput ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
          <div className="bg-gradient-to-br from-gray-50 to-white dark:from-zinc-800 dark:to-zinc-700 p-6 rounded-xl border-2 border-gray-200 dark:border-zinc-600 h-full flex flex-col justify-between shadow-inner">
            <div>
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-4 flex items-center">
                <span className="mr-2">✨</span>
                Your AI Persona Prompt:
              </p>
              <blockquote className="text-zinc-600 dark:text-zinc-400 italic leading-relaxed text-sm min-h-[100px] bg-white dark:bg-zinc-800 p-4 rounded-lg border border-gray-200 dark:border-zinc-600">
                {personaPrompt || 'The persona prompt will appear here after you make a selection.'}
              </blockquote>
            </div>
            {personaPrompt && (
              <button
                onClick={handleCopy}
                className="mt-6 w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-4 focus:ring-orange-500/30 transition-all duration-200 transform hover:scale-105 active:scale-95"
              >
                {copyStatus}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PredefinedPersonas;
