import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorCardProps {
  message: string;
  onRetry: () => void;
}

const ErrorCard: React.FC<ErrorCardProps> = ({ message, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      transition={{ duration: 0.4, type: "spring" }}
      className="glass-card p-6 text-center text-white"
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-4"
      >
        <AlertTriangle className="mx-auto text-red-300" size={48} />
      </motion.div>
      
      <h3 className="text-xl font-semibold mb-2">Oops!</h3>
      <p className="text-white/80 mb-4">{message}</p>
      
      <motion.button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <RefreshCw size={16} />
        Try Again
      </motion.button>
    </motion.div>
  );
};

export default ErrorCard;