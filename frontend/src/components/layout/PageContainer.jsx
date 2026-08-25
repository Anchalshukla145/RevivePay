import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const PageContainer = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-[#FAF9FC] via-[#F5EEFB] to-[#ECE2F7] relative overflow-hidden">
      {/* Dreamy blur background circles */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full bg-brand-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-purple-200/20 blur-3xl pointer-events-none" />

      <Sidebar />
      <div className="flex-grow pl-64 flex flex-col min-h-screen relative z-10">
        <Navbar />
        <main className="p-6 md:p-8 flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
};

export default PageContainer;
