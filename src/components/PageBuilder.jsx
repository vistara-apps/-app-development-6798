import React, { useState } from 'react';
import { ArrowLeft, Eye, Save, Publish, Smartphone, Monitor } from 'lucide-react';
import PromptInput from './PromptInput';
import ComponentPalette from './ComponentPalette';
import PageBuilderCanvas from './PageBuilderCanvas';

export default function PageBuilder({ project, onBack }) {
  const [previewMode, setPreviewMode] = useState('desktop');
  const [showPromptInput, setShowPromptInput] = useState(!project?.generated);
  const [pageData, setPageData] = useState(project?.data || {
    components: [],
    theme: 'default',
    meta: {
      title: 'Untitled Page',
      description: '',
    }
  });

  const handleAIGenerate = (prompt, generatedData) => {
    setPageData(generatedData);
    setShowPromptInput(false);
  };

  const handleSave = () => {
    // Simulate saving
    console.log('Saving project:', { ...project, data: pageData });
  };

  const handlePublish = () => {
    // Simulate publishing
    console.log('Publishing project:', { ...project, data: pageData });
  };

  return (
    <div className="pt-16 h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-white/10 bg-slate-900/50 backdrop-blur-sm">
        <div className="px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-white">{project?.name || 'New Project'}</h1>
              <p className="text-sm text-gray-400">Page Builder</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Preview Mode Toggle */}
            <div className="flex items-center bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-2 rounded-md transition-colors ${
                  previewMode === 'desktop' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-2 rounded-md transition-colors ${
                  previewMode === 'mobile' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => setShowPromptInput(true)}
              className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <span>✨ AI Generate</span>
            </button>

            <button
              onClick={handleSave}
              className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </button>

            <button
              onClick={handlePublish}
              className="btn-primary"
            >
              <Publish className="w-4 h-4 mr-2" />
              Publish
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Component Palette */}
        <div className="w-80 border-r border-white/10 bg-slate-900/30 backdrop-blur-sm overflow-y-auto">
          <ComponentPalette />
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-gray-100">
          <PageBuilderCanvas
            pageData={pageData}
            setPageData={setPageData}
            previewMode={previewMode}
          />
        </div>
      </div>

      {/* AI Prompt Modal */}
      {showPromptInput && (
        <PromptInput
          onClose={() => setShowPromptInput(false)}
          onGenerate={handleAIGenerate}
        />
      )}
    </div>
  );
}