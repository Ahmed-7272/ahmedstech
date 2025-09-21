import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="text-8xl font-bold gradient-text">404</div>
          <h1 className="text-3xl font-bold text-foreground">Page Not Found</h1>
          <p className="text-muted-foreground leading-relaxed">
            The page you're looking for seems to have wandered off into the digital void. 
            Let's get you back on track!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <Link to="/" className="btn-hero inline-flex items-center">
            <Home className="mr-2 w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          
          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => window.history.back()}
            className="btn-hero-outline inline-flex items-center ml-4"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            <span>Go Back</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
