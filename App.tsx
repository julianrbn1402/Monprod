import React from 'react';
import Header from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-amber-50 font-sans flex flex-col">
      <Header />
      <main className="flex-grow">
        <MainContent />
      </main>
    </div>
  );
};

export default App;