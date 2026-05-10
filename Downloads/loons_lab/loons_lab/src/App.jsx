/**
 * App.jsx — Root application component
 * Sets up routing and passes language state to all views.
 */

import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import ReportForm from './components/ReportForm';
import CaseTracker from './components/CaseTracker';

export default function App() {
  const [lang, setLang] = useState('en');

  return (
    <Layout lang={lang} setLang={setLang}>
      <Routes>
        <Route path="/" element={<LandingPage lang={lang} />} />
        <Route path="/report" element={<ReportForm lang={lang} />} />
        <Route path="/track" element={<CaseTracker lang={lang} />} />
      </Routes>
    </Layout>
  );
}
