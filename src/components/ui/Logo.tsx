import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo = ({ className = '', showText = true }: LogoProps) => {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
        <div className="relative bg-gradient-to-br from-accent to-primary-500 p-2 rounded-lg">
          <Layers className="w-6 h-6 text-editorial-dark" />
        </div>
      </motion.div>
      {showText && (
        <>
          <span className="text-2xl font-bold gradient-text">StackToday</span>
          <span className="text-xs text-editorial-gray hidden sm:inline">.net</span>
        </>
      )}
    </Link>
  );
};

