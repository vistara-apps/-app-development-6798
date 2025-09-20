import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock user login
  useEffect(() => {
    const mockUser = {
      userId: uuidv4(),
      email: 'user@example.com',
      subscriptionTier: 'free',
      createdAt: new Date().toISOString()
    };
    setUser(mockUser);
  }, []);

  const createProject = (name, prompt) => {
    const newProject = {
      projectId: uuidv4(),
      userId: user?.userId,
      name,
      aiPrompt: prompt,
      generatedContent: null,
      customDomain: null,
      isPublished: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(prev => 
      prev.map(project => 
        project.projectId === projectId 
          ? { ...project, ...updates, updatedAt: new Date().toISOString() }
          : project
      )
    );
    
    if (currentProject?.projectId === projectId) {
      setCurrentProject(prev => ({ ...prev, ...updates }));
    }
  };

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(project => project.projectId !== projectId));
    if (currentProject?.projectId === projectId) {
      setCurrentProject(null);
    }
  };

  const value = {
    user,
    projects,
    currentProject,
    setCurrentProject,
    isGenerating,
    setIsGenerating,
    createProject,
    updateProject,
    deleteProject
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};