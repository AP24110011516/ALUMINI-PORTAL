import React from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

const NotificationBell = () => {
  return (
    <motion.button 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="relative p-2 rounded-full hover:bg-black/5 transition-colors text-gray-700"
      aria-label="Notifications"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 5 }}
      >
        <Bell size={20} />
      </motion.div>
      <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
    </motion.button>
  );
};

export default NotificationBell;
