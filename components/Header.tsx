
import React from 'react';
// import Button from './Button'; // Assuming you want to use your Button component

interface HeaderProps {
  onLogout: () => void; // Add onLogout prop
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="bg-indigo-800 shadow-lg p-4 flex items-center justify-between sticky top-0 z-10">
      <h1 className="text-xl md:text-2xl font-bold text-white">M-Traffic Cop</h1>
      <div className="flex items-center space-x-4">
        <button 
          onClick={onLogout} 
          className="text-white text-sm font-medium bg-transparent hover:bg-transparent focus:outline-none focus:ring-0"
          aria-label="Log out"
        >
          Log out
        </button>
      </div>
    </header>
  );
};

export default Header;
