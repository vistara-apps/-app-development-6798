import React, { useState } from 'react';
import { X, Wand2, Sparkles } from 'lucide-react';
import { useAI } from '../hooks/useAI';

export default function PromptInput({ onClose, onGenerate }) {
  const [prompt, setPrompt] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('landing');
  const { generatePage, loading } = useAI();

  const templates = [
    { id: 'landing', name: 'Landing Page', description: 'Product or service marketing page' },
    { id: 'portfolio', name: 'Portfolio', description: 'Personal or professional showcase' },
    { id: 'linkinbio', name: 'Link in Bio', description: 'Social media link collection' },
    { id: 'event', name: 'Event Page', description: 'Event registration and details' },
    { id: 'startup', name: 'Startup Page', description: 'Early-stage company presentation' },
  ];

  const examplePrompts = [
    "A landing page for a SaaS productivity tool that helps teams manage projects better",
    "A portfolio site for a freelance graphic designer specializing in branding",
    "An event page for a tech conference with speaker lineup and registration",
    "A link-in-bio page for a fitness influencer with social links and products",
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    try {
      const generatedData = await generatePage(prompt, selectedTemplate);
      onGenerate(prompt, generatedData);
    } catch (error) {
      console.error('Generation failed:', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="glass rounded-xl p-8 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Wand2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">AI Page Generator</h2>
                <p className="text-gray-300">Describe your vision and let AI create it</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Template Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Choose a template type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-500/20 text-white'
                      : 'border-white/20 bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <div className="font-medium">{template.name}</div>
                  <div className="text-sm opacity-75">{template.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Describe your page
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-32 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g., A landing page for a new AI-powered email marketing tool that helps small businesses increase their conversion rates..."
            />
            <div className="mt-2 text-xs text-gray-400">
              {prompt.length}/500 characters
            </div>
          </div>

          {/* Example Prompts */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Need inspiration? Try these examples:
            </label>
            <div className="space-y-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(example)}
                  className="block w-full text-left p-3 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all text-sm"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Page</span>
              </>
            )}
          </button>

          {loading && (
            <div className="mt-4 text-center text-gray-300 text-sm">
              AI is crafting your page... This may take 10-30 seconds
            </div>
          )}
        </div>
      </div>
    </div>
  );
}