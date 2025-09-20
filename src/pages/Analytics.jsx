import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Eye, 
  MousePointer, 
  DollarSign, 
  Users, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Download
} from 'lucide-react';

const Analytics = () => {
  const { projectId } = useParams();
  const { projects } = useApp();
  const [timeRange, setTimeRange] = useState('7d');
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const project = projects.find(p => p.projectId === projectId);
    setCurrentProject(project);
  }, [projectId, projects]);

  // Mock analytics data
  const analyticsData = {
    overview: {
      pageViews: { value: 2543, change: 12.5, trend: 'up' },
      uniqueVisitors: { value: 1876, change: -3.2, trend: 'down' },
      conversions: { value: 89, change: 23.7, trend: 'up' },
      revenue: { value: 2654.50, change: 18.9, trend: 'up' }
    },
    chartData: [
      { date: '2024-01-01', views: 120, visitors: 98, conversions: 4 },
      { date: '2024-01-02', views: 156, visitors: 132, conversions: 6 },
      { date: '2024-01-03', views: 189, visitors: 145, conversions: 8 },
      { date: '2024-01-04', views: 201, visitors: 167, conversions: 7 },
      { date: '2024-01-05', views: 234, visitors: 189, conversions: 12 },
      { date: '2024-01-06', views: 278, visitors: 223, conversions: 15 },
      { date: '2024-01-07', views: 301, visitors: 256, conversions: 18 }
    ],
    deviceData: [
      { name: 'Desktop', value: 58, color: '#8B5CF6' },
      { name: 'Mobile', value: 35, color: '#06B6D4' },
      { name: 'Tablet', value: 7, color: '#10B981' }
    ],
    topPages: [
      { path: '/', views: 1456, conversions: 45 },
      { path: '/pricing', views: 567, conversions: 23 },
      { path: '/features', views: 398, conversions: 12 },
      { path: '/about', views: 234, conversions: 5 }
    ]
  };

  const StatCard = ({ title, value, change, trend, icon: Icon, prefix = '', suffix = '' }) => (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <Icon className="w-8 h-8 text-purple-400" />
        <div className={`flex items-center text-sm ${
          trend === 'up' ? 'text-green-400' : 'text-red-400'
        }`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="text-2xl font-bold mb-1">
        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </div>
      <p className="text-gray-400 text-sm">{title}</p>
    </div>
  );

  if (!currentProject) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Project not found</h2>
          <p className="text-gray-400">The requested project could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-gray-400">{currentProject.name}</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          
          <button className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Page Views"
          value={analyticsData.overview.pageViews.value}
          change={analyticsData.overview.pageViews.change}
          trend={analyticsData.overview.pageViews.trend}
          icon={Eye}
        />
        <StatCard
          title="Unique Visitors"
          value={analyticsData.overview.uniqueVisitors.value}
          change={analyticsData.overview.uniqueVisitors.change}
          trend={analyticsData.overview.uniqueVisitors.trend}
          icon={Users}
        />
        <StatCard
          title="Conversions"
          value={analyticsData.overview.conversions.value}
          change={analyticsData.overview.conversions.change}
          trend={analyticsData.overview.conversions.trend}
          icon={MousePointer}
        />
        <StatCard
          title="Revenue"
          value={analyticsData.overview.revenue.value}
          change={analyticsData.overview.revenue.change}
          trend={analyticsData.overview.revenue.trend}
          icon={DollarSign}
          prefix="$"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Traffic Chart */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Traffic Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="views" stroke="#8B5CF6" strokeWidth={2} />
              <Line type="monotone" dataKey="visitors" stroke="#06B6D4" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Device Breakdown */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Device Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={analyticsData.deviceData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={(entry) => `${entry.name}: ${entry.value}%`}
              >
                {analyticsData.deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Conversion Funnel</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="conversions" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Pages */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Top Pages</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-300">Page</th>
                <th className="text-left py-3 px-4 font-medium text-gray-300">Views</th>
                <th className="text-left py-3 px-4 font-medium text-gray-300">Conversions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-300">Conv. Rate</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.topPages.map((page, index) => (
                <tr key={index} className="border-b border-gray-700/50">
                  <td className="py-3 px-4 font-mono text-sm">{page.path}</td>
                  <td className="py-3 px-4">{page.views.toLocaleString()}</td>
                  <td className="py-3 px-4">{page.conversions}</td>
                  <td className="py-3 px-4">
                    <span className="text-green-400">
                      {((page.conversions / page.views) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;