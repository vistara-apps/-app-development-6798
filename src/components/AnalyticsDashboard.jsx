import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Users, MousePointer, DollarSign, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function AnalyticsDashboard({ user, onBack }) {
  const [timeRange, setTimeRange] = useState('7d');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalViews: 12543,
      uniqueVisitors: 8234,
      conversions: 234,
      revenue: 2845.50,
    },
    chartData: [
      { date: '2024-01-01', views: 120, visitors: 80, conversions: 5 },
      { date: '2024-01-02', views: 150, visitors: 95, conversions: 8 },
      { date: '2024-01-03', views: 180, visitors: 110, conversions: 12 },
      { date: '2024-01-04', views: 200, visitors: 125, conversions: 15 },
      { date: '2024-01-05', views: 175, visitors: 105, conversions: 10 },
      { date: '2024-01-06', views: 220, visitors: 140, conversions: 18 },
      { date: '2024-01-07', views: 250, visitors: 160, conversions: 22 },
    ],
    topPages: [
      { name: 'SaaS Landing Page', views: 5430, conversions: 120 },
      { name: 'Portfolio Site', views: 3210, conversions: 45 },
      { name: 'Event Registration', views: 2890, conversions: 67 },
      { name: 'Product Launch', views: 1013, conversions: 2 },
    ]
  };

  const conversionRate = ((analyticsData.overview.conversions / analyticsData.overview.totalViews) * 100).toFixed(1);

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
            <p className="text-gray-300">Track your page performance and user engagement</p>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center space-x-2 mb-6">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div className="flex bg-white/10 rounded-lg p-1">
            {['24h', '7d', '30d', '90d'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  timeRange === range
                    ? 'bg-white/20 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Views"
            value={analyticsData.overview.totalViews.toLocaleString()}
            icon={<TrendingUp className="w-6 h-6" />}
            change="+12.5%"
            changeType="positive"
          />
          <MetricCard
            title="Unique Visitors"
            value={analyticsData.overview.uniqueVisitors.toLocaleString()}
            icon={<Users className="w-6 h-6" />}
            change="+8.2%"
            changeType="positive"
          />
          <MetricCard
            title="Conversions"
            value={analyticsData.overview.conversions.toLocaleString()}
            icon={<MousePointer className="w-6 h-6" />}
            change="+15.8%"
            changeType="positive"
          />
          <MetricCard
            title="Revenue"
            value={`$${analyticsData.overview.revenue.toLocaleString()}`}
            icon={<DollarSign className="w-6 h-6" />}
            change="+23.1%"
            changeType="positive"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Traffic Chart */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Traffic Overview</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticsData.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#9CA3AF"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    name="Views"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="visitors" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    name="Visitors"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Conversions Chart */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Conversions</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData.chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#9CA3AF"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#F3F4F6'
                    }}
                  />
                  <Bar dataKey="conversions" fill="#10B981" name="Conversions" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Pages */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Top Performing Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-gray-300 font-medium">Page</th>
                  <th className="text-right py-3 px-4 text-gray-300 font-medium">Views</th>
                  <th className="text-right py-3 px-4 text-gray-300 font-medium">Conversions</th>
                  <th className="text-right py-3 px-4 text-gray-300 font-medium">Conv. Rate</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.topPages.map((page, index) => {
                  const rate = ((page.conversions / page.views) * 100).toFixed(1);
                  return (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-4 text-white font-medium">{page.name}</td>
                      <td className="py-3 px-4 text-gray-300 text-right">{page.views.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-300 text-right">{page.conversions}</td>
                      <td className="py-3 px-4 text-gray-300 text-right">{rate}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, change, changeType }) {
  const changeColor = changeType === 'positive' ? 'text-green-400' : 'text-red-400';
  
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="text-blue-400">
          {icon}
        </div>
        <span className={`text-sm font-medium ${changeColor}`}>
          {change}
        </span>
      </div>
      <div>
        <p className="text-gray-300 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
      </div>
    </div>
  );
}