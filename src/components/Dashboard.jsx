import React, { useState } from 'react';
import { Plus, Zap, Globe, BarChart3, Crown, Calendar } from 'lucide-react';

export default function Dashboard({ user, onCreateProject, onSelectProject }) {
  const [projects] = useState([
    {
      id: 1,
      name: 'SaaS Landing Page',
      domain: 'myapp.auraflow.dev',
      status: 'published',
      views: 1234,
      conversions: 45,
      createdAt: '2024-01-15',
      preview: '/api/placeholder/400/300'
    },
    {
      id: 2,
      name: 'Portfolio Site',
      domain: 'portfolio.auraflow.dev',
      status: 'draft',
      views: 0,
      conversions: 0,
      createdAt: '2024-01-20',
      preview: '/api/placeholder/400/300'
    }
  ]);

  const totalViews = projects.reduce((sum, p) => sum + p.views, 0);
  const totalConversions = projects.reduce((sum, p) => sum + p.conversions, 0);

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Welcome back, {user.email?.split('@')[0]}!
              </h1>
              <p className="mt-2 text-gray-300">
                Manage your projects and track performance
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 px-3 py-2 rounded-lg border border-yellow-500/30">
                <Crown className="w-4 h-4 text-yellow-400" />
                <span className="text-yellow-400 font-medium capitalize">
                  {user.subscriptionTier} Plan
                </span>
              </div>
              <button
                onClick={onCreateProject}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Projects"
            value={projects.length}
            icon={<Globe className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Total Views"
            value={totalViews.toLocaleString()}
            icon={<BarChart3 className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Conversions"
            value={totalConversions}
            icon={<Zap className="w-6 h-6" />}
            color="purple"
          />
          <StatCard
            title="Conversion Rate"
            value={totalViews > 0 ? `${((totalConversions / totalViews) * 100).toFixed(1)}%` : '0%'}
            icon={<BarChart3 className="w-6 h-6" />}
            color="orange"
          />
        </div>

        {/* Projects Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Your Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={() => onSelectProject(project)}
              />
            ))}
            
            {/* Create New Project Card */}
            <div
              onClick={onCreateProject}
              className="glass rounded-xl p-6 border-2 border-dashed border-white/30 hover:border-white/50 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[300px] group"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Plus className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Create New Project</h3>
              <p className="text-gray-300 text-center">
                Start building with AI assistance
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <QuickAction
              title="AI Page Generator"
              description="Create a new page with AI"
              icon={<Zap className="w-5 h-5" />}
              onClick={onCreateProject}
            />
            <QuickAction
              title="View Analytics"
              description="Check your performance"
              icon={<BarChart3 className="w-5 h-5" />}
              onClick={() => {}}
            />
            <QuickAction
              title="Upgrade Plan"
              description="Unlock more features"
              icon={<Crown className="w-5 h-5" />}
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colorClasses = {
    blue: 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400',
    green: 'from-green-500/20 to-green-600/20 border-green-500/30 text-green-400',
    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400',
    orange: 'from-orange-500/20 to-orange-600/20 border-orange-500/30 text-orange-400',
  };

  return (
    <div className={`glass rounded-xl p-6 bg-gradient-to-r ${colorClasses[color]} border`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-300 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className={`${colorClasses[color].split(' ')[3]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onSelect }) {
  const statusColors = {
    published: 'bg-green-500/20 text-green-400 border-green-500/30',
    draft: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  };

  return (
    <div className="glass rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
      <div className="aspect-video bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg mb-4 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
          <Globe className="w-12 h-12 text-white/50" />
        </div>
      </div>
      
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
          {project.name}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${statusColors[project.status]}`}>
          {project.status}
        </span>
      </div>
      
      <p className="text-gray-300 text-sm mb-4">{project.domain}</p>
      
      <div className="flex items-center justify-between text-sm text-gray-300 mb-4">
        <span>{project.views} views</span>
        <span>{project.conversions} conversions</span>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 text-xs text-gray-400">
          <Calendar className="w-3 h-3" />
          <span>{new Date(project.createdAt).toLocaleDateString()}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          Edit →
        </button>
      </div>
    </div>
  );
}

function QuickAction({ title, description, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-200 text-left group"
    >
      <div className="flex items-center space-x-3">
        <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
          {icon}
        </div>
        <div>
          <h4 className="text-white font-medium">{title}</h4>
          <p className="text-gray-400 text-sm">{description}</p>
        </div>
      </div>
    </button>
  );
}