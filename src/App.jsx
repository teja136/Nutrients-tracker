import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import FoodLog from './components/FoodLog';
import Analysis from './components/Analysis';
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nutri_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('nutri_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nutri_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('nutri_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('nutri_user');
    }
  }, [user]);

  const addLog = (food) => {
    setLogs([food, ...logs]);
  };

  const removeLog = (id) => {
    setLogs(logs.filter(l => l.id !== id));
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
      {activeTab === 'dashboard' && <Dashboard logs={logs} />}
      {activeTab === 'foodlog' && <FoodLog logs={logs} addLog={addLog} removeLog={removeLog} />}
      {activeTab === 'analysis' && <Analysis logs={logs} />}
    </Layout>
  );
}

export default App;
