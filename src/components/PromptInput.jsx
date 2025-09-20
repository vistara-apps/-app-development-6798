import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generatePageContent } from '../services/aiService';
import { Sparkles, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const PromptInput = ({ onGenerate, onCancel }) => {
  const [projectName, setProjectName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [projectType, setProjectType] = useState('landing');
  const { isGenerating, setIsGenerating } = useApp();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!projectName.trim() || !prompt.trim()) {
      toast.error('Please fill in both project name and description');
      return;
    }

    setIsGenerating(true);
    
    try {
      const content = await generatePageContent(prompt, projectType);
      toast.success('Project created successfully!');
      onGenerate(projectName, prompt, content);
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const suggestions = [
    {
      type: 'landing',
      title: 'SaaS Landing Page',
      prompt: 'A landing page for a project management SaaS tool that helps teams collaborate better'
    },
    {
      type: 'portfolio',
      title: 'Creative Portfolio',
      prompt: 'A portfolio website for a freelance graphic designer showcasing modern, minimalist work'
    },
    {
      type: 'ecommerce',
      title: 'Product Launch',
      prompt: 'A product page for eco-friendly water bottles with subscription service'
    },
    {
      type: 'event',
      title: 'Event Registration',
      prompt: 'A registration page for a tech conference with speakers, schedule, and pricing'
    }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Name */}
      <div>
        <label className="block text-sm font-medium mb-2">Project Name</label>
        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="My Awesome Project"
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          disabled={isGenerating}
        />
      </div>

      {/* Project Type */}
      <div>
        <label className="block text-sm font-medium mb-2">Project Type</label>
        <select
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
          disabled={isGenerating}
        >
          <option value="landing">Landing Page</option>
          <option value="portfolio">Portfolio</option>
          <option value="ecommerce">E-commerce</option>
          <option value="blog">Blog</option>
          <option value="event">Event Page</option>
          <option value="app">Web App</option>
        </select>
      </div>

      {/* AI Prompt */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Describe your project
          <span className="text-gray-400 font-normal ml-2">
            (Be specific about your goals, target audience, and key features)
          </span>
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="I want to create a landing page for my new fitness app that helps people track workouts and connect with personal trainers. The target audience is busy professionals aged 25-40 who want to stay fit but have limited time..."
          rows={4}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 transition-colors resize-none"
          disabled={isGenerating}
        />
      </div>

      {/* Suggestions */}
      <div>
        <label className="block text-sm font-medium mb-3">Quick Start Templates</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setProjectType(suggestion.type);
                setPrompt(suggestion.prompt);
                if (!projectName) {
                  setProjectName(suggestion.title);
                }
              }}
              className="text-left p-3 bg-gray-800/50 border border-gray-700 hover:border-purple-500/50 rounded-lg transition-colors"
              disabled={isGenerating}
            >
              <h4 className="font-medium text-sm mb-1">{suggestion.title}</h4>
              <p className="text-gray-400 text-xs line-clamp-2">{suggestion.prompt}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
          disabled={isGenerating}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isGenerating || !projectName.trim() || !prompt.trim()}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors flex items-center"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate with AI
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default PromptInput;