/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import Catalog from './pages/Catalog';
import Calendar from './pages/Calendar';
import Directory from './pages/Directory';
import VoiceSearch from './pages/VoiceSearch';
import Personalization from './pages/Personalization';
import Auth from './pages/Auth';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser: any) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-green-800 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scanner" element={<Scanner />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/voice-search" element={<VoiceSearch />} />
            <Route path="/personalization" element={<Personalization />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Auth onLogin={setUser} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}



