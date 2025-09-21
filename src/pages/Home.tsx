import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import SocialLinks from '../components/SocialLinks';


const Home = () => {
  const handleWhatsAppContact = () => {
    window.open('https://wa.me/923353083656', '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Subtle overlay to improve text readability while keeping silk visible */}
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]" />
        {/* Enhanced Background Elements */}
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ 
            rotate: { duration: 80, repeat: Infinity, ease: "linear" },
            scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-10 right-10 w-80 h-80 bg-gradient-primary rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            rotate: -360,
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.12, 0.08]
          }}
          transition={{ 
            rotate: { duration: 100, repeat: Infinity, ease: "linear" },
            scale: { duration: 15, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-10 left-10 w-60 h-60 bg-gradient-secondary rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-accent rounded-full opacity-20 blur-2xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
            {/* Left Column - Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-10"
            >
              {/* Welcome Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="inline-flex items-center space-x-3 glass-card px-6 py-3 rounded-full shadow-medium"
              >
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-3 h-3 bg-green-500 rounded-full"
                />
                <span className="text-sm font-semibold text-foreground">Available for exciting projects</span>
              </motion.div>

              {/* Main Headline */}
              <div className="space-y-6">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
                >
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="text-foreground block mb-2"
                  >
                    Welcome, my name is
                  </motion.span>
                  <motion.span 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.9, type: "spring", stiffness: 100 }}
                    className="gradient-text block text-shimmer"
                  >
                    Ahmed ur Rehman
                  </motion.span>
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 }}
                    className="text-foreground block mt-2"
                  >
                    and I am a
                  </motion.span>
                  <motion.span 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.3, type: "spring", stiffness: 100 }}
                    className="gradient-text-secondary block"
                  >
                    Tech Enthusiast
                  </motion.span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                  className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-2xl"
                >
                  Full-stack web & AI engineer building modern, scalable applications 
                  with cutting-edge technologies and innovative solutions.
                </motion.p>
              </div>

              {/* CTA Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <Link to="/projects" className="btn-hero group">
                  <span>View Projects</span>
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
                
                <button onClick={handleWhatsAppContact} className="btn-hero-outline group">
                  <span>Hire Me on WhatsApp</span>
                  <Download className="ml-3 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                </button>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9 }}
                className="pt-8"
              >
                <SocialLinks />
              </motion.div>


            </motion.div>

            {/* Right Column - Profile Image */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative max-w-lg">
                {/* Enhanced Glow Effect Background */}
                <motion.div 
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 3, -3, 0],
                    opacity: [0.2, 0.3, 0.2]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-0 bg-gradient-primary rounded-3xl blur-3xl"
                />
                
                {/* Profile Image Container */}
                <motion.div
                  whileHover={{ 
                    scale: 1.08,
                    rotateY: 8,
                    rotateX: 2,
                    transition: { type: "spring", stiffness: 200, damping: 20 }
                  }}
                  className="relative floating-slow image-glow"
                >
                  <div className="glass-card p-8 rounded-3xl shadow-premium border-2 border-primary/20">
                    <motion.img 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1, duration: 1, type: "spring", stiffness: 100 }}
                      src="/WhatsApp Image 2025-09-21 at 19.32.16_326dcdd3.jpg"
                      alt="Ahmed ur Rehman - Tech Enthusiast and Full Stack Developer" 
                      className="w-full max-w-sm rounded-2xl shadow-strong"
                    />
                  </div>
                </motion.div>

                {/* Enhanced Decorative Elements */}
                <motion.div 
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 8, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 1
                  }}
                  className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-accent rounded-3xl opacity-80 shadow-glow"
                />
                
                <motion.div 
                  animate={{ 
                    y: [0, 12, 0],
                    rotate: [0, -8, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 7, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 2
                  }}
                  className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-secondary rounded-2xl opacity-70 shadow-medium"
                />

                <motion.div 
                  animate={{ 
                    rotate: [0, 360]
                  }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity, 
                    ease: "linear"
                  }}
                  className="absolute top-1/2 -right-8 w-8 h-8 bg-gradient-primary rounded-full opacity-60"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-8 h-14 border-2 border-primary rounded-full flex justify-center shadow-medium glass-card"
          >
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-2 h-6 bg-gradient-primary rounded-full mt-3"
            />
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3 }}
            className="text-sm text-muted-foreground mt-3 text-center font-medium"
          >
            Scroll to explore
          </motion.p>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;