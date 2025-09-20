import React, { useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import AppShell from './components/AppShell';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import PageBuilder from './components/PageBuilder';
import AnalyticsDashboard from './components/AnalyticsDashboard';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setShowAuth(false);
    setCurrentView('dashboard');
  };

  const handleCreateProject = () => {
    setCurrentView('builder');
    setSelectedProject({ id: Date.now(), name: 'New Project' });
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setCurrentView('builder');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            onCreateProject={handleCreateProject}
            onSelectProject={handleSelectProject}
          />
        );
      case 'builder':
        return (
          <DndProvider backend={HTML5Backend}>
            <PageBuilder
              project={selectedProject}
              onBack={() => setCurrentView('dashboard')}
            />
          </DndProvider>
        );
      case 'analytics':
        return (
          <AnalyticsDashboard
            user={user}
            onBack={() => setCurrentView('dashboard')}
          />
        );
      default:
        return (
          <LandingPage
            onLogin={() => setShowAuth(true)}
            onGetStarted={() => setShowAuth(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <AppShell
        user={user}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogin={() => setShowAuth(true)}
        onLogout={() => {
          setUser(null);
          setCurrentView('landing');
        }}
      />
      
      {renderContent()}
      
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

// Landing Page Component
function LandingPage({ onLogin, onGetStarted }) {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
              AI-Powered Landing Pages
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                In Minutes
              </span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-300 leading-relaxed">
              Create stunning marketing sites, link-in-bio pages, and micro-apps with AI assistance. 
              No coding required. Built-in analytics, payments, and SEO optimization.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Building Free
              </button>
              <button
                onClick={onLogin}
                className="btn-secondary bg-white/10 border-white/20 text-white hover:bg-white/20 text-lg px-8 py-4"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating UI Elements */}
        <div className="absolute top-1/4 left-10 hidden lg:block">
          <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-20 animate-float"></div>
        </div>
        <div className="absolute top-1/3 right-10 hidden lg:block">
          <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Everything You Need to Launch Fast
            </h2>
            <p className="mt-4 text-xl text-gray-300">
              Powerful features designed for creators and startups
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="AI-Powered Generation"
              description="Describe your vision and watch AI create a complete landing page with content, layout, and CTAs."
              icon="🤖"
            />
            <FeatureCard
              title="Visual Editor"
              description="Drag-and-drop editor with real-time preview. Customize every element without touching code."
              icon="🎨"
            />
            <FeatureCard
              title="Built-in Payments"
              description="Accept payments instantly with crypto wallet integration. Perfect for digital products and services."
              icon="💳"
            />
            <FeatureCard
              title="Smart Analytics"
              description="Track page views, conversions, and user engagement with actionable insights."
              icon="📊"
            />
            <FeatureCard
              title="SEO Optimized"
              description="Automated SEO checks and accessibility compliance for better search rankings."
              icon="🚀"
            />
            <FeatureCard
              title="One-Click Deploy"
              description="Publish your site instantly with custom domains and global CDN distribution."
              icon="⚡"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ title, description, icon }) {
  return (
    <div className="glass rounded-xl p-6 hover:bg-white/20 transition-all duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  );
}

export default App;