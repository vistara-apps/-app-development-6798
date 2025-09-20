import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { generatePageContent, optimizeContent } from '../services/aiService';
import PageBuilderCanvas from '../components/PageBuilderCanvas';
import ComponentPalette from '../components/ComponentPalette';
import EditableText from '../components/EditableText';
import toast from 'react-hot-toast';
import { 
  Save, 
  Eye, 
  Globe, 
  Smartphone, 
  Tablet, 
  Monitor,
  Sparkles,
  Undo,
  Redo,
  Settings
} from 'lucide-react';

const Editor = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, currentProject, setCurrentProject, updateProject, isGenerating, setIsGenerating } = useApp();
  
  const [viewMode, setViewMode] = useState('desktop'); // desktop, tablet, mobile
  const [showPreview, setShowPreview] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Load project
  useEffect(() => {
    if (projectId) {
      const project = projects.find(p => p.projectId === projectId);
      if (project) {
        setCurrentProject(project);
      } else {
        navigate('/dashboard');
      }
    } else {
      // New project - create default structure
      const defaultContent = {
        title: "New Project",
        description: "A new project created with AuraFlow Builder",
        hero: {
          headline: "Welcome to Your New Project",
          subheadline: "Click to edit and customize your content",
          cta: "Get Started"
        },
        sections: []
      };
      setCurrentProject({
        projectId: 'new',
        name: 'New Project',
        generatedContent: defaultContent
      });
    }
  }, [projectId, projects]);

  // Save project
  const handleSave = () => {
    if (currentProject && projectId !== 'new') {
      updateProject(currentProject.projectId, {
        generatedContent: currentProject.generatedContent
      });
      toast.success('Project saved successfully!');
    }
  };

  // Publish project
  const handlePublish = () => {
    if (currentProject) {
      updateProject(currentProject.projectId, {
        isPublished: true,
        generatedContent: currentProject.generatedContent
      });
      toast.success('Project published successfully!');
    }
  };

  // AI Optimization
  const handleOptimize = async (goal = 'conversions') => {
    if (!currentProject?.generatedContent) return;
    
    setIsGenerating(true);
    try {
      const optimized = await optimizeContent(currentProject.generatedContent, goal);
      setCurrentProject(prev => ({
        ...prev,
        generatedContent: optimized
      }));
      toast.success('Content optimized successfully!');
    } catch (error) {
      toast.error('Failed to optimize content');
    } finally {
      setIsGenerating(false);
    }
  };

  // Update content
  const updateContent = (path, value) => {
    setCurrentProject(prev => {
      const updated = { ...prev };
      const pathArray = path.split('.');
      let current = updated.generatedContent;
      
      for (let i = 0; i < pathArray.length - 1; i++) {
        current = current[pathArray[i]];
      }
      
      current[pathArray[pathArray.length - 1]] = value;
      return updated;
    });
  };

  const viewportSizes = {
    mobile: 'max-w-sm',
    tablet: 'max-w-2xl', 
    desktop: 'max-w-full'
  };

  if (!currentProject) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Loading Editor...</h2>
          <p className="text-gray-400">Please wait while we prepare your workspace</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Toolbar */}
      <div className="bg-gray-900 border-b border-gray-800 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-semibold">{currentProject.name || 'New Project'}</h1>
            
            {/* Viewport Controls */}
            <div className="flex items-center space-x-2 bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-2 rounded ${viewMode === 'mobile' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Mobile View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('tablet')}
                className={`p-2 rounded ${viewMode === 'tablet' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Tablet View"
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-2 rounded ${viewMode === 'desktop' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Desktop View"
              >
                <Monitor className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* AI Optimize */}
            <button
              onClick={() => handleOptimize()}
              disabled={isGenerating}
              className="flex items-center px-3 py-2 text-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 rounded-lg transition-colors"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              Optimize
            </button>

            {/* Preview */}
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                showPreview 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Eye className="w-4 h-4 mr-1" />
              Preview
            </button>

            {/* Save */}
            <button
              onClick={handleSave}
              className="flex items-center px-3 py-2 text-sm bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </button>

            {/* Publish */}
            <button
              onClick={handlePublish}
              className="flex items-center px-3 py-2 text-sm bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
            >
              <Globe className="w-4 h-4 mr-1" />
              Publish
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Component Palette */}
        {!showPreview && (
          <div className="w-64 bg-gray-900 border-r border-gray-800 overflow-y-auto">
            <ComponentPalette />
          </div>
        )}

        {/* Main Canvas */}
        <div className="flex-1 overflow-auto bg-gray-100">
          <div className="min-h-full p-4">
            <div className={`mx-auto bg-white rounded-lg shadow-lg transition-all duration-300 ${viewportSizes[viewMode]}`}>
              <PageBuilderCanvas
                content={currentProject.generatedContent}
                viewMode={viewMode}
                showPreview={showPreview}
                selectedElement={selectedElement}
                onSelectElement={setSelectedElement}
                onUpdateContent={updateContent}
              />
            </div>
          </div>
        </div>

        {/* Properties Panel */}
        {!showPreview && selectedElement && (
          <div className="w-80 bg-gray-900 border-l border-gray-800 p-4 overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Element Properties</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Element Type</label>
                <div className="px-3 py-2 bg-gray-800 rounded-lg text-gray-400">
                  {selectedElement.type}
                </div>
              </div>

              {selectedElement.type === 'text' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <textarea
                    value={selectedElement.content || ''}
                    onChange={(e) => {
                      // Update the selected element content
                      // This would update the actual content in the canvas
                    }}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
                    rows={4}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Styling</label>
                <div className="space-y-2">
                  <button className="w-full px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-left transition-colors">
                    Typography
                  </button>
                  <button className="w-full px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-left transition-colors">
                    Colors
                  </button>
                  <button className="w-full px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-left transition-colors">
                    Spacing
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;