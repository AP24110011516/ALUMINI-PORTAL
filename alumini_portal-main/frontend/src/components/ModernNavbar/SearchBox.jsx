import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

const SearchBox = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative flex items-center">
      <AnimatePresence>
        {isExpanded && (
          <motion.input
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 250, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            type="text"
            placeholder="Search Alumni..."
            className="absolute right-10 h-10 px-4 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-srm-blue/50 text-sm placeholder-gray-500 font-poppins"
          />
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-2 rounded-full hover:bg-black/5 transition-colors text-gray-700 z-10"
        aria-label="Search"
      >
        <Search size={20} />
      </button>
    </div>
  );
};

export default SearchBox;
