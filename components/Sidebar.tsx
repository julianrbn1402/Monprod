import React from 'react';
import { AnimatedClockIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="py-4 flex items-center justify-center gap-4">
        <AnimatedClockIcon className="text-amber-600 h-10 w-10 sm:h-12 sm:w-12" />
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-wider">
              Monitoring Productivity
            </h1>
            <p className="text-sm sm:text-base italic text-amber-800">WEST AREA</p>
        </div>
    </header>
  );
};

export default Header;