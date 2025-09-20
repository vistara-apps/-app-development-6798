import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Toaster } from 'react-hot-toast';

// Components
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Analytics from './pages/Analytics';

// Context
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <AppProvider>
        <Router>
          <div className="min-h-screen bg-gray-950 text-white">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={
                <AppShell>
                  <Dashboard />
                </AppShell>
              } />
              <Route path="/editor/:projectId?" element={
                <AppShell>
                  <Editor />
                </AppShell>
              } />
              <Route path="/analytics/:projectId" element={
                <AppShell>
                  <Analytics />
                </AppShell>
              } />
            </Routes>
            <Toaster 
              position="top-right"
              toastOptions={{
                style: {
                  background: '#1f2937',
                  color: '#fff',
                  border: '1px solid #374151'
                }
              }}
            />
          </div>
        </Router>
      </AppProvider>
    </DndProvider>
  );
}

export default App;