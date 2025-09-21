import { motion } from 'framer-motion';
import { ExternalLink, Star, Zap } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const projects = [
    {
      title: 'CallMint',
      description: 'A sophisticated calling platform built with modern web technologies, featuring real-time communication capabilities and intuitive user interface design.',
      liveUrl: 'https://callmint.tech'
    },
    {
      title: 'Jarvis AI Assistant',
      description: 'An advanced AI assistant application powered by cutting-edge machine learning algorithms, providing intelligent responses and automation capabilities.',
      liveUrl: 'https://jarvis-ahmed.netlify.app'
    },
    {
      title: 'IntelliPro Platform',
      description: 'A comprehensive business intelligence platform that leverages AI to provide actionable insights and automated workflow solutions for enterprises.',
      liveUrl: 'https://intellipro-ahmed.netlify.app'
    },
    {
      title: 'CogniVox AI (Vercel)',
      description: 'Next-generation voice AI platform with natural language processing capabilities, deployed on Vercel for optimal performance and scalability.',
      liveUrl: 'https://cognivoxai.vercel.app'
    },
    {
      title: 'CogniVox AI (Netlify)',
      description: 'Alternative deployment of the CogniVox AI platform, showcasing cross-platform compatibility and redundant hosting strategies.',
      liveUrl: 'https://cognivoxai.netlify.app'
    }
  ];

  const stats = [
    { icon: Star, value: '15+', label: 'Projects Completed' },
    { icon: ExternalLink, value: '5', label: 'Live Applications' },
    { icon: Zap, value: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of my recent work, featuring modern web applications, AI-powered platforms, 
            and innovative solutions built with cutting-edge technologies.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="glass-card rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: index * 0.2, 
                      type: "spring",
                      stiffness: 200
                    }}
                    className="text-center space-y-3"
                  >
                    <motion.div 
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 5,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      className="mx-auto w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-white shadow-medium"
                    >
                      <Icon size={24} />
                    </motion.div>
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-muted-foreground font-medium">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Projects Grid */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                liveUrl={project.liveUrl}
                index={index}
              />
            ))}
          </div>
        </motion.section>

        {/* Technology Stack */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="glass-card rounded-3xl p-8 lg:p-12">
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold gradient-text">
                Built With Modern Technologies
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Each project leverages the latest in web development, AI, and cloud technologies 
                to deliver exceptional performance, scalability, and user experience.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
                {['React', 'Next.js', 'Python', 'Node.js', 'AI/ML', 'Cloud'].map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="p-4 rounded-xl bg-accent/30 text-center font-medium text-foreground"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="glass-card rounded-3xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold gradient-text mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Let's collaborate to bring your ideas to life. I'm always excited to work on 
              new challenges and create innovative solutions.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://wa.me/923353083656', '_blank')}
              className="btn-hero"
            >
              Start Your Project
            </motion.button>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Projects;